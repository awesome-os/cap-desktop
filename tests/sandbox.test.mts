import assert from 'node:assert/strict';
import test from 'node:test';
import type { DesktopExtensionManifest, ExtensionRuntime } from '../src/manifest.mts';
import {
  ExtensionUnmountedError,
  PermissionDeniedError,
  createCapabilityBridge,
  createExtensionHost,
} from '../src/sandbox.mts';

function makeManifest(
  overrides: Partial<DesktopExtensionManifest> = {},
): DesktopExtensionManifest {
  return {
    schemaVersion: 1,
    id: 'io.github.awesome-os.sample-app',
    name: 'Sample App',
    kind: 'app',
    version: '0.0.0-t9c91c69f.b588c6eb.72b8839b.0',
    icon: '🧩',
    description: 'Sample desktop extension for sandbox tests.',
    license: 'Apache-2.0',
    entry: 'sectium://apps/sample/index.html',
    runtime: 'sectium-surface',
    launchModes: ['window', 'standalone', 'kiosk'],
    permissions: ['storage', 'theme', 'clipboard'],
    slots: [{ slot: 'launcher.apps' }],
    ...overrides,
  };
}

test('createCapabilityBridge allows granted permissions and invokes handlers', async () => {
  const files = new Map<string, string>();
  const notified: string[] = [];
  const manifest = makeManifest({
    permissions: [
      'fs',
      'net',
      'notifications',
      'clipboard',
      'windows',
      'tray',
      'theme',
      'storage',
    ],
  });

  const bridge = createCapabilityBridge(manifest, {
    fs: {
      readFile: (path) => files.get(path) ?? '',
      writeFile: (path, content) => {
        files.set(path, content);
      },
    },
    net: {
      fetch: async (url) => new Response(`ok:${url}`, { status: 200 }),
    },
    notifications: {
      notify: (title, body) => {
        notified.push(`${title}:${body ?? ''}`);
      },
    },
    tray: {
      setItem: () => {},
      clear: () => {},
    },
  });

  await bridge.fs.writeFile('/hello.txt', 'world');
  assert.equal(await bridge.fs.readFile('/hello.txt'), 'world');

  const res = await bridge.net.fetch('https://example.test/ping');
  assert.equal(await res.text(), 'ok:https://example.test/ping');

  await bridge.notifications.notify('Done', 'Saved');
  assert.deepEqual(notified, ['Done:Saved']);

  await bridge.clipboard.writeText('copied');
  assert.equal(await bridge.clipboard.readText(), 'copied');

  const winId = await bridge.windows.open({ title: 'Inspector', width: 400 });
  assert.ok(winId.includes(manifest.id));
  await bridge.windows.close(winId);

  await bridge.tray.setItem({ label: 'Sample', icon: '🧩' });
  await bridge.tray.clear();

  assert.equal(await bridge.theme.get(), 'default');
  await bridge.theme.set('liquid-glass');
  assert.equal(await bridge.theme.get(), 'liquid-glass');

  assert.equal(await bridge.storage.get('missing'), null);
  await bridge.storage.set('k', 'v');
  assert.equal(await bridge.storage.get('k'), 'v');
  await bridge.storage.delete('k');
  assert.equal(await bridge.storage.get('k'), null);
});

test('createCapabilityBridge rejects every ungranted capability with PermissionDeniedError', async () => {
  const manifest = makeManifest({
    id: 'io.github.awesome-os.zero-perm',
    permissions: [],
  });
  const bridge = createCapabilityBridge(manifest);

  const checks: Array<[string, () => Promise<unknown>]> = [
    ['fs', () => bridge.fs.readFile('/secret')],
    ['net', () => bridge.net.fetch('https://example.test')],
    ['notifications', () => bridge.notifications.notify('Hi')],
    ['clipboard', () => bridge.clipboard.readText()],
    ['windows', () => bridge.windows.open({ title: 'Pop' })],
    ['tray', () => bridge.tray.setItem({ label: 'Icon' })],
    ['theme', () => bridge.theme.get()],
    ['storage', () => bridge.storage.get('key')],
  ];

  for (const [permission, invoke] of checks) {
    await assert.rejects(
      invoke,
      (err: unknown) => {
        assert.ok(err instanceof PermissionDeniedError);
        assert.equal(err.extensionId, manifest.id);
        assert.equal(err.permission, permission);
        return true;
      },
      `Expected PermissionDeniedError for "${permission}"`,
    );
  }
});

test('extension host supports all 4 runtimes and enforces declared launchModes', () => {
  const runtimes: readonly ExtensionRuntime[] = [
    'inline',
    'sectium-surface',
    'wasm-worker',
    'iframe-sandbox',
  ];
  const host = createExtensionHost();

  for (const runtime of runtimes) {
    const instance = host.mount(
      makeManifest({
        id: `io.github.awesome-os.rt-${runtime}`,
        runtime,
        launchModes: ['window'],
      }),
    );
    assert.equal(instance.runtime, runtime);
    assert.equal(instance.launchMode, 'window');
    assert.equal(instance.kioskMode, false);
    assert.equal(instance.hideChrome, false);
    assert.equal(instance.isMounted(), true);
  }

  assert.equal(host.listMounted().length, 4);

  assert.throws(
    () =>
      host.mount(
        makeManifest({
          id: 'io.github.awesome-os.window-only',
          launchModes: ['window'],
        }),
        { launchMode: 'kiosk' },
      ),
    /launch mode/i,
  );
});

test('extension host sets kioskMode and hideChrome flags correctly', () => {
  const host = createExtensionHost();

  const defaultKiosk = host.mount(
    makeManifest({
      id: 'io.github.awesome-os.kiosk-default',
      launchModes: ['kiosk'],
    }),
    { launchMode: 'kiosk' },
  );
  assert.equal(defaultKiosk.kioskMode, true);
  assert.equal(defaultKiosk.hideChrome, true);

  const visibleChromeKiosk = host.mount(
    makeManifest({
      id: 'io.github.awesome-os.kiosk-chrome',
      launchModes: ['kiosk'],
      kiosk: { hideChrome: false },
    }),
    { launchMode: 'kiosk' },
  );
  assert.equal(visibleChromeKiosk.kioskMode, true);
  assert.equal(visibleChromeKiosk.hideChrome, false);
});

test('unmount and unmountAll dispose instances and reject subsequent bridge calls', async () => {
  const unmountedIds: string[] = [];
  const host = createExtensionHost({
    onUnmount: (id) => unmountedIds.push(id),
  });

  const a = host.mount(
    makeManifest({
      id: 'io.github.awesome-os.app-a',
      permissions: ['storage', 'clipboard'],
    }),
  );
  const b = host.mount(
    makeManifest({
      id: 'io.github.awesome-os.app-b',
      permissions: ['theme'],
    }),
  );

  await a.bridge.storage.set('token', 'abc');
  assert.equal(await a.bridge.storage.get('token'), 'abc');

  assert.equal(host.unmount(a.id), true);
  assert.equal(host.unmount(a.id), false);
  assert.equal(a.isMounted(), false);
  assert.equal(host.listMounted().length, 1);

  await assert.rejects(
    () => a.bridge.storage.get('token'),
    (err: unknown) => {
      assert.ok(err instanceof ExtensionUnmountedError);
      assert.equal(err.extensionId, 'io.github.awesome-os.app-a');
      return true;
    },
  );

  host.unmountAll();
  assert.equal(b.isMounted(), false);
  assert.equal(host.listMounted().length, 0);
  await assert.rejects(
    () => b.bridge.theme.get(),
    ExtensionUnmountedError,
  );

  assert.deepEqual(unmountedIds, [a.id, b.id]);
});
