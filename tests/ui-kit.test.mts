import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import test from 'node:test';
import { DESKTOP_THEMES } from '../src/index.mts';
import {
  DESKTOP_UI_ELEMENTS,
  DESKTOP_UI_KIT,
  DesktopRoot,
  Dialog,
  Dock,
  GitGraph,
  IconGrid,
  IssueList,
  Launcher,
  MenuBar,
  NotebookPreview,
  NotificationToast,
  OrgTree,
  SectiumSurface,
  SettingsSection,
  SplitPane,
  TabBar,
  TopBar,
  TrayItem,
  UI_ELEMENT_REGISTRY,
  WidgetSlot,
  WindowFrame,
  getUiElementUrn,
  getUnifiedUiKitBrowserModule,
  themeToCssVars,
  toUiElementId,
  type DesktopVNode,
} from '../src/ui-kit.mts';

const EXPECTED_ELEMENTS = [
  'DesktopRoot',
  'TopBar',
  'Dock',
  'WindowFrame',
  'WidgetSlot',
  'TrayItem',
  'IconGrid',
  'Launcher',
  'MenuBar',
  'ContextMenu',
  'SplitPane',
  'TabBar',
  'Dialog',
  'NotificationToast',
  'SettingsSection',
  'SectiumSurface',
  'GitGraph',
  'OrgTree',
  'IssueList',
  'NotebookPreview',
] as const;

const THEME = DESKTOP_THEMES[0];

test('DESKTOP_UI_ELEMENTS and factory functions cover all 20 unified elements', () => {
  assert.equal(DESKTOP_UI_ELEMENTS.length, 20);
  assert.deepEqual([...DESKTOP_UI_ELEMENTS], [...EXPECTED_ELEMENTS]);

  for (const name of EXPECTED_ELEMENTS) {
    const factory = DESKTOP_UI_KIT[name];
    assert.equal(typeof factory, 'function', `Expected factory for ${name}`);
  }

  const sectium = SectiumSurface({ surfaceId: 'surf-1' });
  assert.equal(sectium.props.protocol, 'b8g-sectium-v1');

  const samples: DesktopVNode[] = [
    DesktopRoot({ mode: 'modern-glass', theme: THEME }),
    TopBar({ height: '32px' }),
    Dock({ position: 'bottom' }),
    WindowFrame({ windowId: 'win-1', title: 'Notepad' }),
    WidgetSlot({ slot: 'topbar.right' }),
    TrayItem({ icon: '🕒', label: 'Clock' }),
    IconGrid({ columns: 4 }),
    Launcher({ open: true, query: 'note' }),
    MenuBar({ items: ['File', 'Edit'] }),
    DESKTOP_UI_KIT.ContextMenu({ open: false, x: 10, y: 20 }),
    SplitPane({ direction: 'horizontal', ratio: 0.4 }),
    TabBar({ tabs: [{ id: 'a', label: 'A' }], activeTabId: 'a' }),
    Dialog({ title: 'Confirm', open: true }),
    NotificationToast({ title: 'Saved', message: 'File written.', severity: 'success' }),
    SettingsSection({ title: 'Appearance' }),
    sectium,
    GitGraph({ repo: 'awesome-os/cap-desktop', branch: 'main' }),
    OrgTree({ org: 'awesome-os' }),
    IssueList({ state: 'open' }),
    NotebookPreview({ notebookPath: 'guide.ipynb' }),
  ];

  assert.deepEqual(
    samples.map((n) => n.type),
    [...EXPECTED_ELEMENTS],
  );
});

test('DesktopRoot renders full shell chrome in normal mode and zero chrome in kiosk mode', () => {
  const normal = DesktopRoot(
    {
      mode: 'classic95',
      theme: THEME,
      topBar: TopBar({ id: 'top' }),
      dock: Dock({ id: 'dock' }),
      taskbar: { type: 'div', props: { role: 'taskbar' }, children: [] },
    },
    WindowFrame({ windowId: 'app-1', title: 'Signage' }),
  );

  assert.equal(normal.type, 'DesktopRoot');
  assert.equal(normal.props.mode, 'classic95');
  assert.equal(normal.props['data-kiosk'], 'false');
  assert.equal(normal.props.chrome, 'full');
  const normalTypes = normal.children
    .filter((c): c is DesktopVNode => typeof c === 'object' && c !== null)
    .map((c) => c.type);
  assert.ok(normalTypes.includes('TopBar'));
  assert.ok(normalTypes.includes('Dock'));
  assert.ok(normalTypes.includes('WindowFrame'));

  const kiosk = DesktopRoot(
    {
      mode: 'modern-glass',
      theme: THEME,
      kioskApp: 'io.github.awesome-os.kiosk-signage',
      topBar: TopBar({ id: 'top' }),
      dock: Dock({ id: 'dock' }),
      taskbar: { type: 'div', props: { role: 'taskbar' }, children: [] },
    },
    TopBar({ id: 'inline-top' }),
    Dock({ id: 'inline-dock' }),
    MenuBar({ items: ['File'] }),
    TrayItem({ icon: '🔔' }),
    WindowFrame({ windowId: 'signage', title: 'Lobby Signage' }),
  );

  assert.equal(kiosk.props['data-kiosk'], 'true');
  assert.equal(kiosk.props['data-kiosk-app'], 'io.github.awesome-os.kiosk-signage');
  assert.equal(kiosk.props.chrome, 'none');
  const style = kiosk.props.style as Record<string, string>;
  assert.equal(style.position, 'fixed');
  assert.equal(style.width, '100vw');
  assert.equal(style.height, '100vh');

  const kioskTypes = kiosk.children
    .filter((c): c is DesktopVNode => typeof c === 'object' && c !== null)
    .map((c) => c.type);
  assert.deepEqual(kioskTypes, ['WindowFrame']);
});

test('themeToCssVars emits unified --osm-* custom properties for every theme', () => {
  for (const theme of DESKTOP_THEMES) {
    const vars = themeToCssVars(theme);
    const keys = Object.keys(vars);
    assert.ok(keys.length >= 13);
    assert.ok(keys.every((k) => k.startsWith('--osm-')));
    assert.equal(vars['--osm-theme-id'], theme.id);
    assert.equal(vars['--osm-desktop-bg'], theme.desktopBg);
    assert.equal(vars['--osm-chrome-bg'], theme.chromeBg);
    assert.equal(vars['--osm-surface-bg'], theme.surfaceBg);
    assert.equal(vars['--osm-text'], theme.text);
    assert.equal(vars['--osm-muted-text'], theme.mutedText);
    assert.equal(vars['--osm-accent'], theme.accent);
  }
});

test('getUnifiedUiKitBrowserModule returns syntactically valid ES module registering all osmium elements', () => {
  const source = getUnifiedUiKitBrowserModule();
  assert.ok(source.length > 0);

  for (const tag of [
    'osmium-desktop-root',
    'osmium-topbar',
    'osmium-dock',
    'osmium-window-frame',
    'osmium-widget-slot',
    'osmium-tray-item',
  ]) {
    assert.ok(source.includes(tag), `Expected custom element tag "${tag}"`);
  }

  // Validate exact ES module syntax using Node's parser without executing DOM code
  execFileSync(process.execPath, ['--input-type=module', '--check'], {
    input: source,
    stdio: 'pipe',
  });
});

test('UI_ELEMENT_REGISTRY indexes all 20 elements with unique urn:b8g:ui:* entries', () => {
  const keys = Object.keys(UI_ELEMENT_REGISTRY);
  assert.equal(keys.length, 20);
  assert.deepEqual(keys, [...DESKTOP_UI_ELEMENTS]);

  const urns = new Set<string>();
  const ids = new Set<string>();
  const tags = new Set<string>();

  for (const name of DESKTOP_UI_ELEMENTS) {
    const entry = UI_ELEMENT_REGISTRY[name];
    assert.ok(entry, `Missing registry entry for ${name}`);
    assert.equal(entry.id, toUiElementId(name));
    assert.equal(entry.urn, `urn:b8g:ui:${entry.id}`);
    assert.equal(getUiElementUrn(name), entry.urn);
    assert.equal(getUiElementUrn(entry.id), entry.urn);
    assert.ok(entry.urn.startsWith('urn:b8g:ui:'));
    assert.ok(entry.tagName.startsWith('osmium-'));
    assert.deepEqual(entry.renderBackends, [
      'dom-css',
      'react-native-ugdf',
      'cap-skia',
      'cap-dawn',
    ]);
    assert.ok(entry.themeTokens.length > 0);
    assert.ok(entry.themeTokens.every((t) => t.startsWith('--osm-')));

    assert.equal(urns.has(entry.urn), false, `Duplicate URN: ${entry.urn}`);
    assert.equal(ids.has(entry.id), false, `Duplicate id: ${entry.id}`);
    assert.equal(tags.has(entry.tagName), false, `Duplicate tagName: ${entry.tagName}`);
    urns.add(entry.urn);
    ids.add(entry.id);
    tags.add(entry.tagName);
  }

  assert.equal(urns.size, 20);
});
