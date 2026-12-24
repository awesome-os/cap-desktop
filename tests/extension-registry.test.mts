import assert from 'node:assert/strict';
import test from 'node:test';
import {
  validateDesktopExtensionManifest,
  type DesktopExtensionManifest,
} from '../src/manifest.mts';
import {
  createDesktopExtensionRegistry,
  createMemoryStorageAdapter,
} from '../src/registry.mts';

const SAMPLE_APP: DesktopExtensionManifest = {
  schemaVersion: 1,
  id: 'io.github.awesome-os.kiosk-signage',
  name: 'Lobby Signage',
  kind: 'app',
  version: '0.0.0-t9c91c69f.b588c6eb.72b8839b.0',
  icon: '📺',
  description: 'Standalone single-app signage display.',
  license: 'Apache-2.0',
  entry: 'sectium://apps/kiosk-signage/index.html',
  runtime: 'sectium-surface',
  launchModes: ['window', 'standalone', 'kiosk'],
  permissions: ['net', 'storage'],
  slots: [
    { slot: 'desktop.icons', priority: 20, label: 'Signage' },
    { slot: 'dock.items', priority: 50 },
    { slot: 'launcher.apps', priority: 10 },
  ],
  defaultBounds: { width: 1280, height: 720 },
  singleInstance: true,
  kiosk: { hideChrome: true, autoStart: true, exitShortcut: 'Ctrl+Shift+Q' },
  fileAssociations: [{ extension: '.playlist', mimeType: 'application/json' }],
};

const SAMPLE_WIDGET: DesktopExtensionManifest = {
  schemaVersion: 1,
  id: 'io.github.awesome-os.clock-widget',
  name: 'Analog Clock Widget',
  kind: 'widget',
  version: '0.0.0-t11223344.55667788.99aabbcc.0',
  icon: '🕒',
  description: 'Topbar analog clock plugin widget.',
  license: 'Apache-2.0',
  entry: './widgets/clock.mts',
  runtime: 'inline',
  launchModes: ['window'],
  permissions: [],
  slots: [
    { slot: 'topbar.right', priority: 10 },
    { slot: 'dock.items', priority: 5, label: 'Clock' },
  ],
};

test('validateDesktopExtensionManifest accepts valid app and widget manifests', () => {
  const appRes = validateDesktopExtensionManifest(SAMPLE_APP);
  assert.equal(appRes.ok, true);
  assert.equal(appRes.errors.length, 0);
  assert.equal(appRes.manifest?.id, SAMPLE_APP.id);

  const widgetRes = validateDesktopExtensionManifest(SAMPLE_WIDGET);
  assert.equal(widgetRes.ok, true);
  assert.equal(widgetRes.manifest?.kind, 'widget');
});

test('validateDesktopExtensionManifest rejects unsafe entries, bad triplets, and unknown slots/permissions', () => {
  const bad = {
    schemaVersion: 1,
    id: 'INVALID_ID',
    name: '',
    kind: 'app',
    version: '1.0.0',
    icon: '⚠️',
    description: 'Bad manifest',
    license: 'Apache-2.0',
    entry: 'javascript:alert(1)',
    runtime: 'sectium-surface',
    launchModes: ['invalid-mode'],
    permissions: ['root-shell'],
    slots: [{ slot: 'nonexistent.slot' }],
    defaultBounds: { width: -10, height: 0 },
  };
  const res = validateDesktopExtensionManifest(bad);
  assert.equal(res.ok, false);
  const fields = new Set(res.errors.map((e) => e.field));
  for (const expected of [
    'id',
    'name',
    'version',
    'entry',
    'launchModes[0]',
    'permissions[0]',
    'slots[0].slot',
    'defaultBounds',
  ]) {
    assert.ok(fields.has(expected), `Expected validation error on "${expected}"`);
  }
});

test('registry lifecycle: install, slot ordering, permission gate, disable, uninstall, subscribe', () => {
  const events: string[] = [];
  const storage = createMemoryStorageAdapter();
  const registry = createDesktopExtensionRegistry({ storage });
  const unsub = registry.subscribe((e) => events.push(`${e.type}:${e.extensionId ?? ''}`));

  registry.install(SAMPLE_APP);
  registry.install(SAMPLE_WIDGET);

  // Duplicate install blocked without allowOverwrite
  assert.throws(() => registry.install(SAMPLE_APP), /already installed/);

  // Ungranted permission rejected
  assert.throws(
    () =>
      registry.install(
        { ...SAMPLE_APP, id: 'io.github.awesome-os.denied-app' },
        { grantedPermissions: ['storage'] },
      ),
    /ungranted permission/i,
  );

  // Deterministic slot ordering: priority ascending
  const dock = registry.getSlotItems('dock.items');
  assert.deepEqual(
    dock.map((i) => i.extensionId),
    [SAMPLE_WIDGET.id, SAMPLE_APP.id],
  );

  // Disable removes slot contributions but keeps record
  registry.disable(SAMPLE_WIDGET.id);
  assert.equal(registry.getSlotItems('dock.items').length, 1);
  assert.equal(registry.getById(SAMPLE_WIDGET.id)?.enabled, false);

  // Re-enable restores slot items
  registry.enable(SAMPLE_WIDGET.id);
  assert.equal(registry.getSlotItems('dock.items').length, 2);

  // Persistence round-trip
  const restored = createDesktopExtensionRegistry({ storage });
  assert.equal(restored.list().length, 2);

  // Uninstall removes cleanly
  assert.equal(registry.uninstall(SAMPLE_APP.id), true);
  assert.equal(registry.uninstall(SAMPLE_APP.id), false);
  assert.equal(registry.getSlotItems('desktop.icons').length, 0);

  unsub();
  assert.deepEqual(events, [
    `install:${SAMPLE_APP.id}`,
    `install:${SAMPLE_WIDGET.id}`,
    `disable:${SAMPLE_WIDGET.id}`,
    `enable:${SAMPLE_WIDGET.id}`,
    `uninstall:${SAMPLE_APP.id}`,
  ]);
});

test('resolveKioskApp selects autoStart, explicit standalone/kiosk app, and skips disabled apps', () => {
  const registry = createDesktopExtensionRegistry({
    seed: [SAMPLE_APP, SAMPLE_WIDGET],
  });

  // Widget does not support kiosk/standalone
  assert.equal(registry.resolveKioskApp(SAMPLE_WIDGET.id), undefined);

  // Explicit kiosk app resolves
  assert.equal(registry.resolveKioskApp(SAMPLE_APP.id)?.manifest.id, SAMPLE_APP.id);

  // Auto-start resolution picks SAMPLE_APP
  assert.equal(registry.resolveKioskApp()?.manifest.id, SAMPLE_APP.id);

  // Disabled app is skipped
  registry.disable(SAMPLE_APP.id);
  assert.equal(registry.resolveKioskApp(SAMPLE_APP.id), undefined);
  assert.equal(registry.resolveKioskApp(), undefined);
});
