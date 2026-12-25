import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  CAPABILITY_STORE_CATALOG,
  DEFAULT_SHELL_MODE,
  DESKTOP_THEMES,
  PROGRAM_GROUPS,
  SHELL_MODES,
  renderDesktopHtml,
} from '../src/index.mts';
import {
  capabilityManifest,
  createDesktopCapability,
} from '../src/capability.mts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

test('SHELL_MODES exposes win311, classic95, and modern-glass with win311 default', () => {
  assert.deepEqual(SHELL_MODES, ['win311', 'classic95', 'modern-glass']);
  assert.equal(DEFAULT_SHELL_MODE, 'win311');
});

test('PROGRAM_GROUPS contains core and new everyday/power apps across 5 groups', () => {
  const titles = PROGRAM_GROUPS.map((g) => g.title);
  assert.deepEqual(titles, [
    'Main',
    'Accessories',
    'Everyday Guides',
    'Forensic & Security',
    'Live Ecosystem & Tooling',
  ]);

  const main = PROGRAM_GROUPS.find((g) => g.id === 'main');
  assert.deepEqual(
    main?.items.map((i) => i.id),
    [
      'file-manager',
      'control-panel',
      'terminal',
      'recycle-bin',
      'task-manager',
      'capability-store',
      'spotlight',
    ],
  );

  const accessories = PROGRAM_GROUPS.find((g) => g.id === 'accessories');
  assert.deepEqual(
    accessories?.items.map((i) => i.id),
    ['notepad', 'calculator', 'clock'],
  );

  const guides = PROGRAM_GROUPS.find((g) => g.id === 'everyday-guides');
  assert.ok(guides?.items.some((i) => i.target === 'https://awesome-os.github.io/cap-notebook/'));

  const sec = PROGRAM_GROUPS.find((g) => g.id === 'forensic-security');
  assert.ok(sec?.items.some((i) => i.id === 'file-integrity'));
  assert.ok(sec?.items.some((i) => i.target === 'cap-labels'));
  assert.ok(sec?.items.some((i) => i.target === 'cap-noqtis'));

  const eco = PROGRAM_GROUPS.find((g) => g.id === 'live-ecosystem');
  assert.deepEqual(
    eco?.items.map((i) => i.target),
    [
      'https://awesome-os.github.io/infra/',
      'https://awesome-os.github.io/capability-registry/',
      'https://github.com/awesome-os/cap-uv-arena',
      'https://github.com/awesome-os/cap-b8g-wasi-web',
      'https://awesome-os.github.io/cap-notebook/',
    ],
  );
});

test('CAPABILITY_STORE_CATALOG lists all 13 live portals with plain-English copy', () => {
  assert.equal(CAPABILITY_STORE_CATALOG.length, 13);
  const ids = CAPABILITY_STORE_CATALOG.map((p) => p.id);
  for (const expected of [
    'cap-notebook',
    'cap-game-dna',
    'cap-labels',
    'cap-noqtis',
    'cap-forensic',
    'cap-rkanary',
    'cap-pacwiz',
    'cap-t2-rivr',
    'installer',
    'infra',
    'capability-registry',
    'cap-uv-arena',
    'cap-b8g-wasi-web',
  ]) {
    assert.ok(ids.includes(expected), `Expected store catalog to include "${expected}"`);
  }
  for (const item of CAPABILITY_STORE_CATALOG) {
    assert.ok(
      item.url.startsWith('https://awesome-os.github.io/') ||
        item.url.startsWith('https://github.com/awesome-os/'),
    );
    assert.doesNotMatch(item.description, /\bpackages?\b/i, `Store description for ${item.id} should avoid "package(s)" jargon`);
    assert.doesNotMatch(item.name, /\bpackages?\b/i, `Store name for ${item.id} should avoid "package(s)" jargon`);
  }
});

test('DESKTOP_THEMES defines all 7 themes including expanded Liquid Glass themes', () => {
  assert.deepEqual(
    DESKTOP_THEMES.map((t) => t.id),
    [
      'win311-classic',
      'sunrise-mist',
      'high-contrast',
      'aurora-glass',
      'midnight-ocean',
      'obsidian-mesh',
      'emerald-prism',
    ],
  );

  const classic = DESKTOP_THEMES.find((t) => t.id === 'win311-classic');
  assert.equal(classic?.desktopBg, '#008080');
  assert.equal(classic?.chromeBg, '#c0c0c0');
  assert.equal(classic?.titlebarActiveBg, '#000080');
});

test('renderDesktopHtml emits valid shell ladder HTML with parseable inline script', () => {
  const html = renderDesktopHtml({
    title: 'Awesome-OS <Desktop>',
    mode: 'win311',
    themeId: 'win311-classic',
  });

  assert.ok(html.startsWith('<!doctype html>'));
  assert.ok(html.includes('Awesome-OS &lt;Desktop&gt;'));
  assert.ok(!html.includes('<Desktop>'));

  // Validate inline <script> syntax with new Function
  const scriptMatches = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.equal(scriptMatches.length, 1, 'Expected exactly one inline <script> block');
  const scriptBody = scriptMatches[0][1];
  assert.doesNotThrow(() => new Function(scriptBody), 'Inline <script> must parse without syntax errors');

  // All apps & shell modes present
  for (const marker of [
    'desktop-banner',
    'minimized-dock',
    'classic95-taskbar',
    'start-menu',
    'glass-topbar',
    'glass-dock',
    'toast-container',
    'spotlight-overlay',
    'Program Manager',
    'File Manager',
    'Recycle Bin',
    'Task Manager',
    'App Store',
    'Quick Launcher',
    'File Integrity Checker',
    'SHA-256',
    'subtle.digest',
    'Notepad',
    'Terminal',
    'Control Panel',
    'Calculator',
    'Clock',
    'URLSearchParams',
    'localStorage',
    'win311-classic',
    'sunrise-mist',
    'high-contrast',
    'aurora-glass',
    'midnight-ocean',
    'obsidian-mesh',
    'emerald-prism',
    'Alt+Tab',
    'Alt+F4',
    'Ctrl+K',
    'Open in New Tab ↗',
    'openPortalWindow',
    'isEmbeddablePortalUrl',
    'Org Graph & Identity',
    'Capability Registry',
    'UV Arena (WASI + C11)',
    'B8G WASI Web Host',
    'Stealify Notebooks',
  ]) {
    assert.ok(html.includes(marker), `Expected desktop HTML to include "${marker}"`);
  }

  // Ensure Notepad TDZ onReuse bug is gone and Terminal prompt preserves backslash
  assert.ok(!scriptBody.includes('onReuse() { if (filePath) loadFileIntoNotepad(filePath); }'));
  assert.ok(scriptBody.includes('A:\\\\&gt;'), 'Terminal prompt should emit escaped backslash before &gt;');

  const pagesHtmlPath = join(root, 'dist', 'pages', 'index.html');
  const nojekyllPath = join(root, 'dist', 'pages', '.nojekyll');
  if (existsSync(pagesHtmlPath)) {
    const built = readFileSync(pagesHtmlPath, 'utf8');
    assert.ok(built.startsWith('<!doctype html>'));
    assert.ok(existsSync(nojekyllPath));
  }
});

test('Native Capability facade, manifest.json, and prebuilt/manifest conform to SemVer-Triplet Algebra', () => {
  assert.equal(capabilityManifest.id, 'io.github.awesome-os.cap-desktop');
  assert.equal(capabilityManifest.license, 'Apache-2.0');
  assert.equal(capabilityManifest.isolation, 'section');
  assert.deepEqual(capabilityManifest.kinds, ['desktop', 'shell', 'ui']);
  assert.deepEqual(capabilityManifest.requires, [
    'io.github.awesome-os.cap-wm',
    'io.github.awesome-os.cap-notebook',
  ]);
  assert.deepEqual(capabilityManifest.provides, [
    'desktop.modes',
    'desktop.groups',
    'desktop.themes',
    'desktop.renderHtml',
  ]);
  assert.equal(capabilityManifest.prebuilt, 'prebuilt/manifest');
  assert.match(
    String(capabilityManifest.version),
    /^0\.0\.0-t[a-f0-9]{8}\.[a-f0-9]{8}\.[a-f0-9]{8}\.0$/,
  );

  const cap = createDesktopCapability();
  assert.deepEqual(cap['desktop.modes'](), SHELL_MODES);
  assert.equal(cap['desktop.groups']().length, 5);
  assert.equal(cap['desktop.themes']().length, 7);
  assert.ok(cap['desktop.renderHtml']().startsWith('<!doctype html>'));

  const prebuiltText = readFileSync(join(root, 'prebuilt', 'manifest'), 'utf8');
  assert.match(prebuiltText, /^abi=[a-f0-9]{8}$/m);
  assert.match(prebuiltText, /^signature=[a-f0-9]{8}$/m);
  assert.match(prebuiltText, /^impl=[a-f0-9]{8}$/m);
});

test('renderDesktopHtml supports standalone ?mode=kiosk&app=<id> mode', () => {
  const html = renderDesktopHtml();

  const scriptMatches = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.equal(scriptMatches.length, 1);
  assert.doesNotThrow(() => new Function(scriptMatches[0][1]));

  for (const marker of [
    'data-kiosk',
    'body[data-kiosk="true"] #desktop-banner',
    'body[data-kiosk="true"] #minimized-dock',
    'body[data-kiosk="true"] #classic95-taskbar',
    'body[data-kiosk="true"] #start-menu',
    'body[data-kiosk="true"] #glass-topbar',
    'body[data-kiosk="true"] #glass-dock',
    'body[data-kiosk="true"] #desktop-icons',
    'width: 100vw !important;',
    'height: 100vh !important;',
    "params.get('mode') === 'kiosk'",
    "params.get('app')",
    "document.body.setAttribute('data-kiosk', 'true')",
  ]) {
    assert.ok(html.includes(marker), `Expected kiosk HTML to include "${marker}"`);
  }
});
