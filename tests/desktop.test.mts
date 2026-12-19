import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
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

test('PROGRAM_GROUPS contains Main, Accessories, Everyday Guides, and Forensic & Security', () => {
  const titles = PROGRAM_GROUPS.map((g) => g.title);
  assert.deepEqual(titles, [
    'Main',
    'Accessories',
    'Everyday Guides',
    'Forensic & Security',
  ]);

  const main = PROGRAM_GROUPS.find((g) => g.id === 'main');
  assert.deepEqual(
    main?.items.map((i) => i.id),
    ['file-manager', 'control-panel', 'terminal'],
  );

  const accessories = PROGRAM_GROUPS.find((g) => g.id === 'accessories');
  assert.deepEqual(
    accessories?.items.map((i) => i.id),
    ['notepad', 'calculator', 'clock'],
  );

  const guides = PROGRAM_GROUPS.find((g) => g.id === 'everyday-guides');
  assert.ok(guides?.items.some((i) => i.target === 'https://awesome-os.github.io/cap-notebook/'));

  const sec = PROGRAM_GROUPS.find((g) => g.id === 'forensic-security');
  assert.ok(sec?.items.some((i) => i.target === 'cap-labels'));
  assert.ok(sec?.items.some((i) => i.target === 'cap-noqtis'));
});

test('DESKTOP_THEMES defines win311-classic, sunrise-mist, and high-contrast', () => {
  assert.deepEqual(
    DESKTOP_THEMES.map((t) => t.id),
    ['win311-classic', 'sunrise-mist', 'high-contrast'],
  );

  const classic = DESKTOP_THEMES.find((t) => t.id === 'win311-classic');
  assert.equal(classic?.desktopBg, '#008080');
  assert.equal(classic?.chromeBg, '#c0c0c0');
  assert.equal(classic?.titlebarActiveBg, '#000080');
});

test('renderDesktopHtml emits self-contained Windows 3.11 parity desktop HTML', () => {
  const html = renderDesktopHtml({
    title: 'Awesome-OS <Desktop>',
    mode: 'win311',
    themeId: 'win311-classic',
  });

  assert.ok(html.startsWith('<!doctype html>'));
  assert.ok(html.includes('Awesome-OS &lt;Desktop&gt;'));
  assert.ok(!html.includes('<Desktop>'));

  // All Win 3.11 apps present
  for (const appName of [
    'Program Manager',
    'File Manager',
    'Notepad',
    'Terminal',
    'Control Panel',
    'Calculator',
    'Clock',
    'Help / Everyday Guides',
  ]) {
    assert.ok(html.includes(appName), `Expected desktop HTML to include "${appName}"`);
  }

  // Key interactive features & shell commands
  for (const marker of [
    'localStorage',
    'README.txt',
    'welcome.md',
    'notes/ideas.txt',
    'win-resize-handle',
    'minimized-dock',
    'Alt+Tab',
    'Alt+F4',
    'win311-classic',
    'sunrise-mist',
    'high-contrast',
    'https://awesome-os.github.io/cap-notebook/',
    'https://awesome-os.github.io/installer/',
    'whoami',
    'mkdir',
  ]) {
    assert.ok(html.includes(marker), `Expected desktop HTML to include "${marker}"`);
  }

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
  assert.equal(cap['desktop.groups']().length, 4);
  assert.equal(cap['desktop.themes']().length, 3);
  assert.ok(cap['desktop.renderHtml']().startsWith('<!doctype html>'));

  const prebuiltText = readFileSync(join(root, 'prebuilt', 'manifest'), 'utf8');
  assert.match(prebuiltText, /^abi=[a-f0-9]{8}$/m);
  assert.match(prebuiltText, /^signature=[a-f0-9]{8}$/m);
  assert.match(prebuiltText, /^impl=[a-f0-9]{8}$/m);
});
