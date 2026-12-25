/**
 * @file src/ui-kit.mts
 * @description Unified Desktop UI Kit for `cap-desktop`.
 *
 * Provides a single zero-dependency virtual node contract (`DesktopVNode`),
 * element factories for all 20 unified desktop primitives (usable by both
 * React-UGDF reconcilers and custom element renderers), the `--osm-*` CSS
 * custom property theme contract, full-bleed single-app kiosk mode in
 * `DesktopRoot`, and a self-contained browser ES module registering core
 * `<osmium-*>` Web Components.
 *
 * Implements awesome-os/cap-desktop#4.
 * Zero npm dependencies, erasableSyntaxOnly TypeScript (.mts).
 */
import type { DesktopTheme, ShellMode } from './index.mts';
import type { DesktopSlot } from './manifest.mts';
import type { ResolvedSlotItem } from './registry.mts';

export const DESKTOP_UI_ELEMENTS = [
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

export type DesktopUiElementName = (typeof DESKTOP_UI_ELEMENTS)[number];

export type UiRenderBackend =
  | 'dom-css'
  | 'react-native-ugdf'
  | 'cap-skia'
  | 'cap-dawn';

export const UI_RENDER_BACKENDS = [
  'dom-css',
  'react-native-ugdf',
  'cap-skia',
  'cap-dawn',
] as const satisfies readonly UiRenderBackend[];

export type UiElementUrn = `urn:b8g:ui:${string}`;

export interface UiElementRegistryEntry {
  readonly id: string;
  readonly urn: UiElementUrn;
  readonly tagName: string;
  readonly renderBackends: readonly UiRenderBackend[];
  readonly themeTokens: readonly string[];
}

export function toUiElementId(name: DesktopUiElementName): string {
  return name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

export function getUiElementUrn(nameOrId: DesktopUiElementName | string): UiElementUrn {
  const id = (DESKTOP_UI_ELEMENTS as readonly string[]).includes(nameOrId)
    ? toUiElementId(nameOrId as DesktopUiElementName)
    : nameOrId.toLowerCase();
  return `urn:b8g:ui:${id}`;
}

export const UI_ELEMENT_REGISTRY: Readonly<
  Record<DesktopUiElementName, UiElementRegistryEntry>
> = {
  DesktopRoot: {
    id: 'desktop-root',
    urn: 'urn:b8g:ui:desktop-root',
    tagName: 'osmium-desktop-root',
    renderBackends: UI_RENDER_BACKENDS,
    themeTokens: ['--osm-theme-id', '--osm-desktop-bg', '--osm-text'],
  },
  TopBar: {
    id: 'top-bar',
    urn: 'urn:b8g:ui:top-bar',
    tagName: 'osmium-topbar',
    renderBackends: UI_RENDER_BACKENDS,
    themeTokens: ['--osm-chrome-bg', '--osm-text', '--osm-border-dark'],
  },
  Dock: {
    id: 'dock',
    urn: 'urn:b8g:ui:dock',
    tagName: 'osmium-dock',
    renderBackends: UI_RENDER_BACKENDS,
    themeTokens: ['--osm-chrome-bg', '--osm-text', '--osm-border-light'],
  },
  WindowFrame: {
    id: 'window-frame',
    urn: 'urn:b8g:ui:window-frame',
    tagName: 'osmium-window-frame',
    renderBackends: UI_RENDER_BACKENDS,
    themeTokens: [
      '--osm-surface-bg',
      '--osm-text',
      '--osm-titlebar-active-bg',
      '--osm-titlebar-active-text',
      '--osm-titlebar-inactive-bg',
      '--osm-titlebar-inactive-text',
      '--osm-border-dark',
      '--osm-border-shadow',
    ],
  },
  WidgetSlot: {
    id: 'widget-slot',
    urn: 'urn:b8g:ui:widget-slot',
    tagName: 'osmium-widget-slot',
    renderBackends: UI_RENDER_BACKENDS,
    themeTokens: ['--osm-text'],
  },
  TrayItem: {
    id: 'tray-item',
    urn: 'urn:b8g:ui:tray-item',
    tagName: 'osmium-tray-item',
    renderBackends: UI_RENDER_BACKENDS,
    themeTokens: ['--osm-text', '--osm-accent'],
  },
  IconGrid: {
    id: 'icon-grid',
    urn: 'urn:b8g:ui:icon-grid',
    tagName: 'osmium-icon-grid',
    renderBackends: UI_RENDER_BACKENDS,
    themeTokens: ['--osm-desktop-bg', '--osm-text', '--osm-accent'],
  },
  Launcher: {
    id: 'launcher',
    urn: 'urn:b8g:ui:launcher',
    tagName: 'osmium-launcher',
    renderBackends: UI_RENDER_BACKENDS,
    themeTokens: ['--osm-surface-bg', '--osm-text', '--osm-muted-text', '--osm-accent', '--osm-border-shadow'],
  },
  MenuBar: {
    id: 'menu-bar',
    urn: 'urn:b8g:ui:menu-bar',
    tagName: 'osmium-menu-bar',
    renderBackends: UI_RENDER_BACKENDS,
    themeTokens: ['--osm-chrome-bg', '--osm-text', '--osm-border-dark', '--osm-accent'],
  },
  ContextMenu: {
    id: 'context-menu',
    urn: 'urn:b8g:ui:context-menu',
    tagName: 'osmium-context-menu',
    renderBackends: UI_RENDER_BACKENDS,
    themeTokens: ['--osm-surface-bg', '--osm-text', '--osm-border-dark', '--osm-border-shadow', '--osm-accent'],
  },
  SplitPane: {
    id: 'split-pane',
    urn: 'urn:b8g:ui:split-pane',
    tagName: 'osmium-split-pane',
    renderBackends: UI_RENDER_BACKENDS,
    themeTokens: ['--osm-border-light', '--osm-border-dark'],
  },
  TabBar: {
    id: 'tab-bar',
    urn: 'urn:b8g:ui:tab-bar',
    tagName: 'osmium-tab-bar',
    renderBackends: UI_RENDER_BACKENDS,
    themeTokens: ['--osm-chrome-bg', '--osm-surface-bg', '--osm-text', '--osm-muted-text', '--osm-accent'],
  },
  Dialog: {
    id: 'dialog',
    urn: 'urn:b8g:ui:dialog',
    tagName: 'osmium-dialog',
    renderBackends: UI_RENDER_BACKENDS,
    themeTokens: [
      '--osm-surface-bg',
      '--osm-text',
      '--osm-titlebar-active-bg',
      '--osm-titlebar-active-text',
      '--osm-border-dark',
      '--osm-border-shadow',
    ],
  },
  NotificationToast: {
    id: 'notification-toast',
    urn: 'urn:b8g:ui:notification-toast',
    tagName: 'osmium-notification-toast',
    renderBackends: UI_RENDER_BACKENDS,
    themeTokens: ['--osm-surface-bg', '--osm-text', '--osm-muted-text', '--osm-accent', '--osm-border-shadow'],
  },
  SettingsSection: {
    id: 'settings-section',
    urn: 'urn:b8g:ui:settings-section',
    tagName: 'osmium-settings-section',
    renderBackends: UI_RENDER_BACKENDS,
    themeTokens: ['--osm-surface-bg', '--osm-text', '--osm-muted-text', '--osm-border-light', '--osm-border-dark'],
  },
  SectiumSurface: {
    id: 'sectium-surface',
    urn: 'urn:b8g:ui:sectium-surface',
    tagName: 'osmium-sectium-surface',
    renderBackends: UI_RENDER_BACKENDS,
    themeTokens: ['--osm-surface-bg', '--osm-text', '--osm-border-dark', '--osm-accent'],
  },
  GitGraph: {
    id: 'git-graph',
    urn: 'urn:b8g:ui:git-graph',
    tagName: 'osmium-git-graph',
    renderBackends: UI_RENDER_BACKENDS,
    themeTokens: ['--osm-surface-bg', '--osm-text', '--osm-muted-text', '--osm-border-dark', '--osm-accent'],
  },
  OrgTree: {
    id: 'org-tree',
    urn: 'urn:b8g:ui:org-tree',
    tagName: 'osmium-org-tree',
    renderBackends: UI_RENDER_BACKENDS,
    themeTokens: ['--osm-surface-bg', '--osm-text', '--osm-muted-text', '--osm-border-light', '--osm-accent'],
  },
  IssueList: {
    id: 'issue-list',
    urn: 'urn:b8g:ui:issue-list',
    tagName: 'osmium-issue-list',
    renderBackends: UI_RENDER_BACKENDS,
    themeTokens: ['--osm-surface-bg', '--osm-text', '--osm-muted-text', '--osm-border-dark', '--osm-accent'],
  },
  NotebookPreview: {
    id: 'notebook-preview',
    urn: 'urn:b8g:ui:notebook-preview',
    tagName: 'osmium-notebook-preview',
    renderBackends: UI_RENDER_BACKENDS,
    themeTokens: ['--osm-surface-bg', '--osm-text', '--osm-muted-text', '--osm-border-dark', '--osm-accent'],
  },
} as const;

export type DesktopVNodeChild =
  | DesktopVNode
  | string
  | number
  | boolean
  | null
  | undefined;

export interface DesktopVNode {
  readonly type: DesktopUiElementName | string;
  readonly props: Readonly<Record<string, unknown>>;
  readonly children: readonly DesktopVNodeChild[];
  readonly key?: string | number;
}

export interface BaseElementProps {
  readonly id?: string;
  readonly key?: string | number;
  readonly className?: string;
  readonly ariaLabel?: string;
  readonly style?: Readonly<Record<string, string>>;
  readonly [key: string]: unknown;
}

export interface DesktopRootProps extends BaseElementProps {
  readonly mode: ShellMode;
  readonly theme: DesktopTheme;
  readonly kioskApp?: string;
  readonly topBar?: DesktopVNode | null;
  readonly dock?: DesktopVNode | null;
  readonly taskbar?: DesktopVNode | null;
}

export interface TopBarProps extends BaseElementProps {
  readonly height?: string;
}

export interface DockProps extends BaseElementProps {
  readonly position?: 'bottom' | 'left' | 'right';
}

export interface WindowFrameProps extends BaseElementProps {
  readonly windowId: string;
  readonly title: string;
  readonly icon?: string;
  readonly active?: boolean;
  readonly maximized?: boolean;
  readonly minimized?: boolean;
  readonly x?: number;
  readonly y?: number;
  readonly width?: number;
  readonly height?: number;
}

export interface WidgetSlotProps extends BaseElementProps {
  readonly slot: DesktopSlot;
  readonly items?: readonly ResolvedSlotItem[];
}

export interface TrayItemProps extends BaseElementProps {
  readonly icon: string;
  readonly label?: string;
  readonly tooltip?: string;
}

export interface IconGridProps extends BaseElementProps {
  readonly columns?: number;
}

export interface LauncherProps extends BaseElementProps {
  readonly open?: boolean;
  readonly query?: string;
}

export interface MenuBarProps extends BaseElementProps {
  readonly items?: readonly string[];
}

export interface ContextMenuProps extends BaseElementProps {
  readonly open?: boolean;
  readonly x?: number;
  readonly y?: number;
}

export interface SplitPaneProps extends BaseElementProps {
  readonly direction?: 'horizontal' | 'vertical';
  readonly ratio?: number;
}

export interface TabBarProps extends BaseElementProps {
  readonly tabs: readonly { readonly id: string; readonly label: string }[];
  readonly activeTabId?: string;
}

export interface DialogProps extends BaseElementProps {
  readonly title: string;
  readonly open?: boolean;
  readonly modal?: boolean;
}

export interface NotificationToastProps extends BaseElementProps {
  readonly title: string;
  readonly message: string;
  readonly severity?: 'info' | 'warning' | 'error' | 'success';
}

export interface SettingsSectionProps extends BaseElementProps {
  readonly title: string;
  readonly description?: string;
}

export interface SectiumSurfaceProps extends BaseElementProps {
  readonly protocol?: string;
  readonly surfaceId?: string;
}

export interface GitGraphProps extends BaseElementProps {
  readonly repo?: string;
  readonly branch?: string;
  readonly compact?: boolean;
}

export interface OrgTreeProps extends BaseElementProps {
  readonly org?: string;
  readonly expandedIds?: readonly string[];
}

export interface IssueListProps extends BaseElementProps {
  readonly state?: 'open' | 'closed' | 'all';
  readonly labels?: readonly string[];
}

export interface NotebookPreviewProps extends BaseElementProps {
  readonly notebookPath?: string;
  readonly readOnly?: boolean;
}

/**
 * Emits the unified `--osm-*` CSS custom property map from a `DesktopTheme`.
 */
export function themeToCssVars(theme: DesktopTheme): Record<string, string> {
  return {
    '--osm-theme-id': theme.id,
    '--osm-desktop-bg': theme.desktopBg,
    '--osm-chrome-bg': theme.chromeBg,
    '--osm-surface-bg': theme.surfaceBg,
    '--osm-text': theme.text,
    '--osm-muted-text': theme.mutedText,
    '--osm-titlebar-active-bg': theme.titlebarActiveBg,
    '--osm-titlebar-active-text': theme.titlebarActiveText,
    '--osm-titlebar-inactive-bg': theme.titlebarInactiveBg,
    '--osm-titlebar-inactive-text': theme.titlebarInactiveText,
    '--osm-border-light': theme.borderLight,
    '--osm-border-dark': theme.borderDark,
    '--osm-border-shadow': theme.borderShadow,
    '--osm-accent': theme.accent,
  };
}

function normalizeChildren(
  children: readonly DesktopVNodeChild[],
): readonly DesktopVNodeChild[] {
  return children.filter(
    (child) => child !== null && child !== undefined && child !== false && child !== true,
  );
}

export function createDesktopVNode(
  type: DesktopUiElementName | string,
  props: Readonly<Record<string, unknown>> = {},
  ...children: DesktopVNodeChild[]
): DesktopVNode {
  const { key, ...rest } = props;
  const node: DesktopVNode = {
    type,
    props: rest,
    children: normalizeChildren(children),
    ...(typeof key === 'string' || typeof key === 'number' ? { key } : {}),
  };
  return node;
}

const KIOSK_EXCLUDED_CHROME = new Set<string>([
  'TopBar',
  'Dock',
  'MenuBar',
  'TrayItem',
  'taskbar',
]);

function isExcludedKioskChild(child: DesktopVNodeChild): boolean {
  if (typeof child !== 'object' || child === null) return false;
  if (KIOSK_EXCLUDED_CHROME.has(child.type)) return true;
  if (child.props.role === 'taskbar' || child.props['data-chrome'] === 'shell') {
    return true;
  }
  return false;
}

/**
 * Root desktop shell container supporting `win311`, `classic95`, and
 * `modern-glass` modes, unified `--osm-*` theme variables, and full-bleed
 * single-app kiosk mode when `kioskApp` is set (zero taskbar/dock/topbar chrome).
 */
export function DesktopRoot(
  props: DesktopRootProps,
  ...children: DesktopVNodeChild[]
): DesktopVNode {
  const { mode, theme, kioskApp, topBar, dock, taskbar, style, ...rest } = props;
  const cssVars = themeToCssVars(theme);
  const isKiosk = typeof kioskApp === 'string' && kioskApp.trim().length > 0;

  if (isKiosk) {
    const kioskChildren = children.filter((child) => !isExcludedKioskChild(child));
    return createDesktopVNode(
      'DesktopRoot',
      {
        ...rest,
        mode,
        'data-mode': mode,
        'data-theme': theme.id,
        'data-kiosk': 'true',
        'data-kiosk-app': kioskApp.trim(),
        kioskApp: kioskApp.trim(),
        chrome: 'none',
        style: {
          ...cssVars,
          position: 'fixed',
          inset: '0',
          width: '100vw',
          height: '100vh',
          margin: '0',
          padding: '0',
          overflow: 'hidden',
          ...style,
        },
      },
      ...kioskChildren,
    );
  }

  const composedChildren: DesktopVNodeChild[] = [];
  if (topBar) composedChildren.push(topBar);
  composedChildren.push(...children);
  if (dock) composedChildren.push(dock);
  if (taskbar) composedChildren.push(taskbar);

  return createDesktopVNode(
    'DesktopRoot',
    {
      ...rest,
      mode,
      'data-mode': mode,
      'data-theme': theme.id,
      'data-kiosk': 'false',
      chrome: 'full',
      style: {
        ...cssVars,
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        ...style,
      },
    },
    ...composedChildren,
  );
}

export function TopBar(
  props: TopBarProps = {},
  ...children: DesktopVNodeChild[]
): DesktopVNode {
  return createDesktopVNode('TopBar', { role: 'banner', 'data-chrome': 'shell', ...props }, ...children);
}

export function Dock(
  props: DockProps = {},
  ...children: DesktopVNodeChild[]
): DesktopVNode {
  return createDesktopVNode(
    'Dock',
    { role: 'navigation', position: props.position ?? 'bottom', 'data-chrome': 'shell', ...props },
    ...children,
  );
}

export function WindowFrame(
  props: WindowFrameProps,
  ...children: DesktopVNodeChild[]
): DesktopVNode {
  return createDesktopVNode('WindowFrame', { role: 'dialog', ...props }, ...children);
}

export function WidgetSlot(
  props: WidgetSlotProps,
  ...children: DesktopVNodeChild[]
): DesktopVNode {
  const { slot, items = [], ...rest } = props;
  const resolvedChildren: DesktopVNodeChild[] =
    children.length > 0
      ? children
      : items.map((item) =>
          createDesktopVNode('TrayItem', {
            key: item.extensionId,
            icon: item.icon,
            label: item.label,
            'data-extension-id': item.extensionId,
            'data-slot': slot,
          }),
        );
  return createDesktopVNode(
    'WidgetSlot',
    { ...rest, slot, 'data-slot': slot, itemCount: items.length },
    ...resolvedChildren,
  );
}

export function TrayItem(
  props: TrayItemProps,
  ...children: DesktopVNodeChild[]
): DesktopVNode {
  return createDesktopVNode('TrayItem', { role: 'button', ...props }, ...children);
}

export function IconGrid(
  props: IconGridProps = {},
  ...children: DesktopVNodeChild[]
): DesktopVNode {
  return createDesktopVNode('IconGrid', { role: 'grid', ...props }, ...children);
}

export function Launcher(
  props: LauncherProps = {},
  ...children: DesktopVNodeChild[]
): DesktopVNode {
  return createDesktopVNode('Launcher', { role: 'search', ...props }, ...children);
}

export function MenuBar(
  props: MenuBarProps = {},
  ...children: DesktopVNodeChild[]
): DesktopVNode {
  return createDesktopVNode('MenuBar', { role: 'menubar', 'data-chrome': 'shell', ...props }, ...children);
}

export function ContextMenu(
  props: ContextMenuProps = {},
  ...children: DesktopVNodeChild[]
): DesktopVNode {
  return createDesktopVNode('ContextMenu', { role: 'menu', ...props }, ...children);
}

export function SplitPane(
  props: SplitPaneProps = {},
  ...children: DesktopVNodeChild[]
): DesktopVNode {
  return createDesktopVNode(
    'SplitPane',
    { direction: props.direction ?? 'horizontal', ratio: props.ratio ?? 0.5, ...props },
    ...children,
  );
}

export function TabBar(
  props: TabBarProps,
  ...children: DesktopVNodeChild[]
): DesktopVNode {
  return createDesktopVNode('TabBar', { role: 'tablist', ...props }, ...children);
}

export function Dialog(
  props: DialogProps,
  ...children: DesktopVNodeChild[]
): DesktopVNode {
  return createDesktopVNode(
    'Dialog',
    { role: 'dialog', 'aria-modal': props.modal ?? true, ...props },
    ...children,
  );
}

export function NotificationToast(
  props: NotificationToastProps,
  ...children: DesktopVNodeChild[]
): DesktopVNode {
  return createDesktopVNode(
    'NotificationToast',
    { role: 'status', severity: props.severity ?? 'info', ...props },
    ...children,
  );
}

export function SettingsSection(
  props: SettingsSectionProps,
  ...children: DesktopVNodeChild[]
): DesktopVNode {
  return createDesktopVNode('SettingsSection', { role: 'region', ...props }, ...children);
}

export function SectiumSurface(
  props: SectiumSurfaceProps = {},
  ...children: DesktopVNodeChild[]
): DesktopVNode {
  return createDesktopVNode(
    'SectiumSurface',
    { role: 'region', ...props, protocol: 'b8g-sectium-v1' },
    ...children,
  );
}

export function GitGraph(
  props: GitGraphProps = {},
  ...children: DesktopVNodeChild[]
): DesktopVNode {
  return createDesktopVNode('GitGraph', { role: 'region', ...props }, ...children);
}

export function OrgTree(
  props: OrgTreeProps = {},
  ...children: DesktopVNodeChild[]
): DesktopVNode {
  return createDesktopVNode('OrgTree', { role: 'tree', ...props }, ...children);
}

export function IssueList(
  props: IssueListProps = {},
  ...children: DesktopVNodeChild[]
): DesktopVNode {
  return createDesktopVNode(
    'IssueList',
    { role: 'list', state: props.state ?? 'open', ...props },
    ...children,
  );
}

export function NotebookPreview(
  props: NotebookPreviewProps = {},
  ...children: DesktopVNodeChild[]
): DesktopVNode {
  return createDesktopVNode(
    'NotebookPreview',
    { role: 'document', readOnly: props.readOnly ?? true, ...props },
    ...children,
  );
}

export const DESKTOP_UI_KIT = {
  DesktopRoot,
  TopBar,
  Dock,
  WindowFrame,
  WidgetSlot,
  TrayItem,
  IconGrid,
  Launcher,
  MenuBar,
  ContextMenu,
  SplitPane,
  TabBar,
  Dialog,
  NotificationToast,
  SettingsSection,
  SectiumSurface,
  GitGraph,
  OrgTree,
  IssueList,
  NotebookPreview,
} as const;

/**
 * Returns a self-contained, zero-dependency browser ES module string that
 * registers the core `<osmium-*>` Custom Elements against the host DOM.
 */
export function getUnifiedUiKitBrowserModule(): string {
  return `// Awesome-OS Unified Desktop UI Kit — Custom Elements (zero-dep ES module)
export const OSMIUM_CUSTOM_ELEMENTS = [
  'osmium-desktop-root',
  'osmium-topbar',
  'osmium-dock',
  'osmium-window-frame',
  'osmium-widget-slot',
  'osmium-tray-item',
];

function defineOnce(tag, ctor) {
  if (typeof customElements !== 'undefined' && !customElements.get(tag)) {
    customElements.define(tag, ctor);
  }
}

function attachBaseShadow(el, styles, markup) {
  if (!el.shadowRoot && typeof el.attachShadow === 'function') {
    const root = el.attachShadow({ mode: 'open' });
    root.innerHTML = '<style>' + styles + '</style>' + markup;
  }
}

export class OsmiumDesktopRootElement extends HTMLElement {
  static get observedAttributes() {
    return ['mode', 'kiosk-app'];
  }
  connectedCallback() {
    this.render();
  }
  attributeChangedCallback() {
    this.render();
  }
  render() {
    const kioskApp = (this.getAttribute('kiosk-app') || '').trim();
    const isKiosk = kioskApp.length > 0;
    const chromeStyles = isKiosk
      ? ':host{position:fixed;inset:0;width:100vw;height:100vh;display:block;overflow:hidden;background:var(--osm-desktop-bg,#008080);color:var(--osm-text,#111);} ::slotted(osmium-topbar),::slotted(osmium-dock){display:none !important;}'
      : ':host{position:relative;width:100%;height:100%;display:flex;flex-direction:column;overflow:hidden;background:var(--osm-desktop-bg,#008080);color:var(--osm-text,#111);}';
    if (!this.shadowRoot) {
      attachBaseShadow(this, chromeStyles, '<slot></slot>');
    } else {
      const styleEl = this.shadowRoot.querySelector('style');
      if (styleEl) styleEl.textContent = chromeStyles;
    }
    this.setAttribute('data-kiosk', isKiosk ? 'true' : 'false');
  }
}

export class OsmiumTopBarElement extends HTMLElement {
  connectedCallback() {
    attachBaseShadow(
      this,
      ':host{display:flex;align-items:center;justify-content:space-between;min-height:32px;padding:0 10px;background:var(--osm-chrome-bg,#c0c0c0);color:var(--osm-text,#111);border-bottom:1px solid var(--osm-border-dark,#808080);}',
      '<slot name="left"></slot><slot name="center"></slot><slot name="right"></slot><slot></slot>',
    );
  }
}

export class OsmiumDockElement extends HTMLElement {
  connectedCallback() {
    attachBaseShadow(
      this,
      ':host{display:flex;align-items:center;justify-content:center;gap:6px;padding:6px 10px;background:var(--osm-chrome-bg,#c0c0c0);color:var(--osm-text,#111);border-top:1px solid var(--osm-border-light,#fff);}',
      '<slot></slot>',
    );
  }
}

export class OsmiumWindowFrameElement extends HTMLElement {
  connectedCallback() {
    const title = this.getAttribute('title') || 'Window';
    attachBaseShadow(
      this,
      ':host{display:flex;flex-direction:column;background:var(--osm-surface-bg,#fff);color:var(--osm-text,#111);border:1px solid var(--osm-border-dark,#808080);box-shadow:0 8px 24px var(--osm-border-shadow,rgba(0,0,0,.35));}' +
        '.titlebar{display:flex;align-items:center;justify-content:space-between;padding:4px 8px;background:var(--osm-titlebar-active-bg,#000080);color:var(--osm-titlebar-active-text,#fff);font-weight:600;}' +
        '.body{flex:1 1 auto;min-height:0;overflow:auto;}',
      '<div class="titlebar"><span class="title"></span><slot name="controls"></slot></div><div class="body"><slot></slot></div>',
    );
    const titleEl = this.shadowRoot && this.shadowRoot.querySelector('.title');
    if (titleEl) titleEl.textContent = title;
  }
}

export class OsmiumWidgetSlotElement extends HTMLElement {
  connectedCallback() {
    attachBaseShadow(
      this,
      ':host{display:inline-flex;align-items:center;gap:4px;}',
      '<slot></slot>',
    );
  }
}

export class OsmiumTrayItemElement extends HTMLElement {
  connectedCallback() {
    attachBaseShadow(
      this,
      ':host{display:inline-flex;align-items:center;gap:4px;padding:2px 6px;cursor:pointer;color:var(--osm-text,#111);}',
      '<slot></slot>',
    );
  }
}

export function registerOsmiumUiKit() {
  defineOnce('osmium-desktop-root', OsmiumDesktopRootElement);
  defineOnce('osmium-topbar', OsmiumTopBarElement);
  defineOnce('osmium-dock', OsmiumDockElement);
  defineOnce('osmium-window-frame', OsmiumWindowFrameElement);
  defineOnce('osmium-widget-slot', OsmiumWidgetSlotElement);
  defineOnce('osmium-tray-item', OsmiumTrayItemElement);
  return OSMIUM_CUSTOM_ELEMENTS;
}

registerOsmiumUiKit();
`;
}
