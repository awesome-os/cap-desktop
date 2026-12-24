import assert from 'node:assert/strict';
import test from 'node:test';
import {
  classifyTripletDrift,
  createExtensionLifecycleManager,
  inspectPermissions,
  parseSemVerTriplet,
} from '../src/lifecycle.mts';
import type { DesktopExtensionManifest } from '../src/manifest.mts';
import { createDesktopExtensionRegistry } from '../src/registry.mts';

const BASE_VERSION = '0.0.0-t9c91c69f.b588c6eb.72b8839b.0';
const IMPL_DRIFT_VERSION = '0.0.0-t9c91c69f.b588c6eb.aaaaaaaa.0';
const SIG_DRIFT_VERSION = '0.0.0-t9c91c69f.bbbbbbbb.72b8839b.0';
const ABI_DRIFT_VERSION = '0.0.0-tcccccccc.b588c6eb.72b8839b.0';

function makeManifest(
  overrides: Partial<DesktopExtensionManifest> = {},
): DesktopExtensionManifest {
  return {
    schemaVersion: 1,
    id: 'io.github.awesome-os.notes',
    name: 'Awesome Notes',
    kind: 'app',
    version: BASE_VERSION,
    icon: '📝',
    description: 'Lightweight note-taking app.',
    license: 'Apache-2.0',
    entry: 'sectium://apps/notes/index.html',
    runtime: 'sectium-surface',
    launchModes: ['window'],
    permissions: ['storage'],
    slots: [{ slot: 'launcher.apps', priority: 10 }],
    ...overrides,
  };
}

test('parseSemVerTriplet parses valid triplets and rejects invalid strings', () => {
  assert.deepEqual(parseSemVerTriplet(BASE_VERSION), {
    abi: '9c91c69f',
    signature: 'b588c6eb',
    impl: '72b8839b',
  });
  assert.equal(parseSemVerTriplet('1.2.3'), null);
  assert.equal(parseSemVerTriplet('0.0.0-tABCDEF12.b588c6eb.72b8839b.0'), null);
  assert.equal(parseSemVerTriplet('0.0.0-t9c91c69f.b588c6eb.72b8839b.1'), null);
});

test('classifyTripletDrift distinguishes all four drift classes', () => {
  assert.equal(classifyTripletDrift(BASE_VERSION, BASE_VERSION), 'none');
  assert.equal(
    classifyTripletDrift(BASE_VERSION, IMPL_DRIFT_VERSION),
    'impl-only',
  );
  assert.equal(
    classifyTripletDrift(BASE_VERSION, SIG_DRIFT_VERSION),
    'signature-change',
  );
  assert.equal(
    classifyTripletDrift(BASE_VERSION, ABI_DRIFT_VERSION),
    'abi-breaking',
  );
  assert.equal(classifyTripletDrift(BASE_VERSION, 'invalid'), 'abi-breaking');
});

test('inspectPermissions reports none, low, and elevated risk levels', () => {
  const noneRes = inspectPermissions(makeManifest({ permissions: [] }));
  assert.equal(noneRes.riskLevel, 'none');
  assert.deepEqual(noneRes.permissions, []);
  assert.deepEqual(noneRes.summary, []);

  const lowRes = inspectPermissions(
    makeManifest({ permissions: ['storage', 'theme'] }),
  );
  assert.equal(lowRes.riskLevel, 'low');
  assert.deepEqual(lowRes.permissions, ['storage', 'theme']);
  assert.equal(lowRes.summary.length, 2);

  const elevatedRes = inspectPermissions(
    makeManifest({ permissions: ['storage', 'net'] }),
  );
  assert.equal(elevatedRes.riskLevel, 'elevated');
  assert.equal(elevatedRes.summary.length, 2);
});

test('resolveSource handles objects, https, file, local path, and capability-registry URIs offline', async () => {
  const manifest = makeManifest();
  const seen: string[] = [];
  const fixtures = new Map<string, unknown>([
    ['https://example.invalid/releases/notes.b8p.json', manifest],
    ['file:///tmp/notes/osmium.app.json', JSON.stringify(manifest)],
    ['./local/osmium.app.json', manifest],
    ['capability-registry:io.github.awesome-os.notes', manifest],
  ]);

  const registry = createDesktopExtensionRegistry();
  const manager = createExtensionLifecycleManager(registry, {
    fetcher: async (source) => {
      seen.push(source);
      if (!fixtures.has(source)) {
        throw new Error(`Unexpected fixture source: ${source}`);
      }
      return fixtures.get(source);
    },
  });

  const fromObj = await manager.resolveSource(manifest);
  assert.equal(fromObj.id, manifest.id);

  for (const uri of fixtures.keys()) {
    const resolved = await manager.resolveSource(uri);
    assert.equal(resolved.id, manifest.id);
    assert.equal(resolved.version, BASE_VERSION);
  }

  assert.deepEqual(seen, [...fixtures.keys()]);
  await assert.rejects(
    () => manager.resolveSource('javascript:alert(1)'),
    /Unsupported extension source/i,
  );
});

test('previewInstall, installWithConsent, updateExtension ABI guard, and uninstallExtension', async () => {
  const registry = createDesktopExtensionRegistry();
  const base = makeManifest({ permissions: ['storage', 'net'] });
  const implUpdate = makeManifest({
    version: IMPL_DRIFT_VERSION,
    permissions: ['storage', 'net'],
  });
  const abiUpdate = makeManifest({
    version: ABI_DRIFT_VERSION,
    permissions: ['storage', 'net'],
  });

  const sources = new Map<string, DesktopExtensionManifest>([
    ['capability-registry:io.github.awesome-os.notes', base],
  ]);

  const manager = createExtensionLifecycleManager(registry, {
    fetcher: async (source) => sources.get(source),
  });

  // Preview fresh install
  const initialPreview = await manager.previewInstall(
    'capability-registry:io.github.awesome-os.notes',
  );
  assert.equal(initialPreview.isUpdate, false);
  assert.equal(initialPreview.driftFromInstalled, null);
  assert.equal(initialPreview.permissions.riskLevel, 'elevated');

  // Consent gate rejects partial permissions
  await assert.rejects(
    () =>
      manager.installWithConsent(
        'capability-registry:io.github.awesome-os.notes',
        ['storage'],
      ),
    /ungranted permission/i,
  );

  // Full consent installs and records source
  const installed = await manager.installWithConsent(
    'capability-registry:io.github.awesome-os.notes',
    ['storage', 'net'],
  );
  assert.equal(installed.manifest.id, base.id);
  assert.equal(
    installed.source,
    'capability-registry:io.github.awesome-os.notes',
  );

  // Preview update shows drift
  const updatePreview = await manager.previewInstall(implUpdate);
  assert.equal(updatePreview.isUpdate, true);
  assert.equal(updatePreview.driftFromInstalled, 'impl-only');

  // Non-breaking update succeeds
  const afterImpl = await manager.updateExtension(base.id, implUpdate);
  assert.equal(afterImpl.manifest.version, IMPL_DRIFT_VERSION);

  // ABI-breaking update blocked by default
  await assert.rejects(
    () => manager.updateExtension(base.id, abiUpdate),
    /ABI-breaking/i,
  );
  assert.equal(registry.getById(base.id)?.manifest.version, IMPL_DRIFT_VERSION);

  // ABI-breaking update allowed when explicitly opted in
  const afterAbi = await manager.updateExtension(base.id, abiUpdate, {
    allowAbiBreaking: true,
  });
  assert.equal(afterAbi.manifest.version, ABI_DRIFT_VERSION);

  // Uninstall delegates to registry
  assert.equal(manager.uninstallExtension(base.id), true);
  assert.equal(manager.uninstallExtension(base.id), false);
  assert.equal(registry.getById(base.id), undefined);
});
