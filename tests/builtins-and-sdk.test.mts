import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { BUILTIN_APP_MANIFESTS, seedBuiltinApps } from '../src/builtins.mts';
import { validateDesktopExtensionManifest } from '../src/manifest.mts';
import { createDesktopExtensionRegistry } from '../src/registry.mts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const sdkDir = join(__dirname, '..', 'examples', 'sdk');

const EXPECTED_BUILTIN_IDS = [
  'file-manager',
  'control-panel',
  'terminal',
  'recycle-bin',
  'task-manager',
  'capability-store',
  'spotlight',
  'notepad',
  'calculator',
  'clock',
  'help',
  'file-integrity',
] as const;

function readJson(path: string): unknown {
  return JSON.parse(readFileSync(path, 'utf8'));
}

test('BUILTIN_APP_MANIFESTS defines all 12 valid built-in app manifests', () => {
  assert.equal(BUILTIN_APP_MANIFESTS.length, 12);

  const ids = BUILTIN_APP_MANIFESTS.map((m) => m.id);
  for (const appId of EXPECTED_BUILTIN_IDS) {
    assert.ok(
      ids.includes(`io.github.awesome-os.desktop.${appId}`),
      `Missing built-in manifest for "${appId}"`,
    );
  }

  for (const manifest of BUILTIN_APP_MANIFESTS) {
    const result = validateDesktopExtensionManifest(manifest);
    assert.equal(
      result.ok,
      true,
      `Manifest "${manifest.id}" failed validation: ${result.errors.map((e) => `${e.field}: ${e.message}`).join('; ')}`,
    );
    assert.equal(manifest.runtime, 'inline');
    assert.ok(manifest.entry.startsWith('builtin:'));
    assert.deepEqual(manifest.launchModes, ['window', 'standalone', 'kiosk']);
    assert.equal(manifest.version, '0.0.0-t9c91c69f.b588c6eb.72b8839b.0');
  }
});

test('SDK JSON templates validate cleanly against DesktopExtensionManifest schema', () => {
  const templateApp = readJson(join(sdkDir, 'template-app.json'));
  const appRes = validateDesktopExtensionManifest(templateApp);
  assert.equal(appRes.ok, true, appRes.errors.map((e) => e.message).join('; '));
  assert.deepEqual(appRes.manifest?.launchModes, ['window', 'standalone']);

  const templateWidget = readJson(join(sdkDir, 'template-widget.json'));
  const widgetRes = validateDesktopExtensionManifest(templateWidget);
  assert.equal(widgetRes.ok, true, widgetRes.errors.map((e) => e.message).join('; '));
  assert.equal(widgetRes.manifest?.kind, 'widget');
  assert.deepEqual(
    widgetRes.manifest?.slots.map((s) => s.slot),
    ['topbar.right', 'quickSettings.tiles'],
  );

  const kioskDemo = readJson(join(sdkDir, 'kiosk-demo.json'));
  const kioskRes = validateDesktopExtensionManifest(kioskDemo);
  assert.equal(kioskRes.ok, true, kioskRes.errors.map((e) => e.message).join('; '));
  assert.deepEqual(kioskRes.manifest?.launchModes, ['kiosk', 'standalone']);
  assert.deepEqual(kioskRes.manifest?.kiosk, {
    hideChrome: true,
    autoStart: true,
    exitShortcut: 'Ctrl+Shift+Q',
  });
});

test('seedBuiltinApps populates registry idempotently and supports resolveKioskApp', () => {
  const registry = createDesktopExtensionRegistry();
  const seeded = seedBuiltinApps(registry);
  assert.equal(seeded.length, 12);
  assert.equal(registry.list().length, 12);

  // Idempotent second call does not throw or duplicate
  const seededAgain = seedBuiltinApps(registry);
  assert.equal(seededAgain.length, 12);
  assert.equal(registry.list().length, 12);

  // Slots are populated
  assert.ok(registry.getSlotItems('launcher.apps').length >= 12);
  assert.ok(registry.getSlotItems('desktop.icons').length >= 10);
  assert.ok(registry.getSlotItems('dock.items').length >= 5);

  // resolveKioskApp resolves built-in notepad
  const notepad = registry.resolveKioskApp('io.github.awesome-os.desktop.notepad');
  assert.ok(notepad, 'Expected notepad to resolve for kiosk/standalone mode');
  assert.equal(notepad.manifest.id, 'io.github.awesome-os.desktop.notepad');
  assert.equal(notepad.manifest.entry, 'builtin:notepad');
});

test('built-in manifests and SDK templates contain zero "package(s)" jargon', () => {
  const jargonRe = /\bpackages?\b/i;

  for (const manifest of BUILTIN_APP_MANIFESTS) {
    assert.equal(
      jargonRe.test(manifest.description),
      false,
      `Found prohibited jargon in "${manifest.id}" description: ${manifest.description}`,
    );
  }

  for (const file of ['template-app.json', 'template-widget.json', 'kiosk-demo.json']) {
    const raw = readFileSync(join(sdkDir, file), 'utf8');
    assert.equal(
      jargonRe.test(raw),
      false,
      `Found prohibited jargon in examples/sdk/${file}`,
    );
  }
});
