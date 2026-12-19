/**
 * @file src/index.mts
 * @description Awesome-OS Desktop Shell Capability — Phase 1 Windows 3.11 Parity Desktop.
 * Zero npm dependencies, erasableSyntaxOnly TypeScript (.mts).
 */

export const SHELL_MODES = ['win311', 'classic95', 'modern-glass'] as const;
export type ShellMode = (typeof SHELL_MODES)[number];
export const DEFAULT_SHELL_MODE: ShellMode = 'win311';

export type ProgramItemKind = 'app' | 'link' | 'info';

export interface ProgramItem {
  readonly id: string;
  readonly label: string;
  readonly icon: string;
  readonly kind: ProgramItemKind;
  readonly target: string;
  readonly description: string;
}

export interface ProgramGroup {
  readonly id: string;
  readonly title: string;
  readonly icon: string;
  readonly description: string;
  readonly items: readonly ProgramItem[];
}

export const PROGRAM_GROUPS: readonly ProgramGroup[] = [
  {
    id: 'main',
    title: 'Main',
    icon: '🗂️',
    description: 'Core system utilities for files, settings, and command execution.',
    items: [
      {
        id: 'file-manager',
        label: 'File Manager',
        icon: '📁',
        kind: 'app',
        target: 'file-manager',
        description: 'Browse, create, rename, and delete files in the persistent virtual filesystem.',
      },
      {
        id: 'control-panel',
        label: 'Control Panel',
        icon: '🎛️',
        kind: 'app',
        target: 'control-panel',
        description: 'Switch desktop themes, preview shell modes, and adjust font size.',
      },
      {
        id: 'terminal',
        label: 'Terminal',
        icon: '⬛',
        kind: 'app',
        target: 'terminal',
        description: 'Interactive command prompt wired to the shared virtual filesystem.',
      },
    ],
  },
  {
    id: 'accessories',
    title: 'Accessories',
    icon: '🧰',
    description: 'Everyday productivity accessories included with Phase 1 parity.',
    items: [
      {
        id: 'notepad',
        label: 'Notepad',
        icon: '📝',
        kind: 'app',
        target: 'notepad',
        description: 'Plain text editor with Open, Save, and New wired to the virtual filesystem.',
      },
      {
        id: 'calculator',
        label: 'Calculator',
        icon: '🧮',
        kind: 'app',
        target: 'calculator',
        description: 'Clean 4-function desk calculator (+, -, *, /, C, =).',
      },
      {
        id: 'clock',
        label: 'Clock',
        icon: '🕒',
        kind: 'app',
        target: 'clock',
        description: 'Live digital and SVG analog desktop clock.',
      },
    ],
  },
  {
    id: 'everyday-guides',
    title: 'Everyday Guides',
    icon: '📘',
    description: 'Friendly documentation, interactive notebooks, and installer links.',
    items: [
      {
        id: 'help-guides',
        label: 'Help / Guides',
        icon: '❓',
        kind: 'app',
        target: 'help',
        description: 'Embedded Windows 3.11 parity quick-start guide and Awesome-OS links.',
      },
      {
        id: 'cap-notebook-link',
        label: 'Notebooks',
        icon: '📓',
        kind: 'link',
        target: 'https://awesome-os.github.io/cap-notebook/',
        description: 'Open Awesome-OS Everyday Guides & Interactive Notebook Portal.',
      },
      {
        id: 'installer-link',
        label: 'Installer',
        icon: '💿',
        kind: 'link',
        target: 'https://awesome-os.github.io/installer/',
        description: 'Open the Awesome-OS web installer portal.',
      },
    ],
  },
  {
    id: 'forensic-security',
    title: 'Forensic & Security',
    icon: '🛡️',
    description: 'Capability integrity, labeling, and post-quantum security references.',
    items: [
      {
        id: 'cap-labels-info',
        label: 'cap-labels',
        icon: '🏷️',
        kind: 'info',
        target: 'cap-labels',
        description: 'Categorical integrity & classification label capability (awesome-os/cap-labels).',
      },
      {
        id: 'cap-noqtis-info',
        label: 'cap-noqtis',
        icon: '🔐',
        kind: 'info',
        target: 'cap-noqtis',
        description: 'Post-quantum cryptographic & forensic verification capability (awesome-os/cap-noqtis).',
      },
    ],
  },
] as const;

export interface DesktopTheme {
  readonly id: 'win311-classic' | 'sunrise-mist' | 'high-contrast';
  readonly name: string;
  readonly description: string;
  readonly desktopBg: string;
  readonly chromeBg: string;
  readonly surfaceBg: string;
  readonly text: string;
  readonly mutedText: string;
  readonly titlebarActiveBg: string;
  readonly titlebarActiveText: string;
  readonly titlebarInactiveBg: string;
  readonly titlebarInactiveText: string;
  readonly borderLight: string;
  readonly borderDark: string;
  readonly borderShadow: string;
  readonly accent: string;
}

export const DESKTOP_THEMES: readonly DesktopTheme[] = [
  {
    id: 'win311-classic',
    name: 'Windows 3.11 Classic',
    description: 'Classic teal desktop, crisp silver beveled chrome, and navy active titlebars.',
    desktopBg: '#008080',
    chromeBg: '#c0c0c0',
    surfaceBg: '#ffffff',
    text: '#111111',
    mutedText: '#444444',
    titlebarActiveBg: '#000080',
    titlebarActiveText: '#ffffff',
    titlebarInactiveBg: '#808080',
    titlebarInactiveText: '#e0e0e0',
    borderLight: '#ffffff',
    borderDark: '#808080',
    borderShadow: '#000000',
    accent: '#000080',
  },
  {
    id: 'sunrise-mist',
    name: 'Sunrise Mist',
    description: 'Warm dark brown translucent glass inspired by Awesome-OS Liquid Glass.',
    desktopBg: 'radial-gradient(circle at 20% 15%, #5c3a24 0%, #2a1810 48%, #160d09 100%)',
    chromeBg: 'rgba(54, 34, 24, 0.88)',
    surfaceBg: 'rgba(28, 17, 12, 0.92)',
    text: '#f8ece2',
    mutedText: '#c8ab96',
    titlebarActiveBg: 'linear-gradient(90deg, #9b5228 0%, #6b3318 100%)',
    titlebarActiveText: '#fff7f0',
    titlebarInactiveBg: 'rgba(66, 44, 32, 0.9)',
    titlebarInactiveText: '#bfa28e',
    borderLight: 'rgba(255, 214, 182, 0.28)',
    borderDark: 'rgba(18, 9, 5, 0.72)',
    borderShadow: 'rgba(0, 0, 0, 0.65)',
    accent: '#e08b4f',
  },
  {
    id: 'high-contrast',
    name: 'High Contrast',
    description: 'Accessible black, white, and yellow high-contrast theme for maximum legibility.',
    desktopBg: '#000000',
    chromeBg: '#000000',
    surfaceBg: '#000000',
    text: '#ffffff',
    mutedText: '#ffff00',
    titlebarActiveBg: '#ffff00',
    titlebarActiveText: '#000000',
    titlebarInactiveBg: '#1f1f1f',
    titlebarInactiveText: '#ffffff',
    borderLight: '#ffffff',
    borderDark: '#ffff00',
    borderShadow: '#ffffff',
    accent: '#ffff00',
  },
] as const;

export interface DesktopRenderOptions {
  readonly title?: string;
  readonly mode?: ShellMode;
  readonly themeId?: DesktopTheme['id'];
  readonly repoUrl?: string;
  readonly notebookUrl?: string;
  readonly installerUrl?: string;
}

function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function safeJsonForScript(value: unknown): string {
  return JSON.stringify(value)
    .replaceAll('<', '\\u003c')
    .replaceAll('>', '\\u003e')
    .replaceAll('&', '\\u0026')
    .replaceAll('\u2028', '\\u2028')
    .replaceAll('\u2029', '\\u2029');
}

export function renderDesktopHtml(options: DesktopRenderOptions = {}): string {
  const title = options.title ?? 'Awesome-OS Desktop — Windows 3.11 Parity';
  const initialMode: ShellMode = options.mode && SHELL_MODES.includes(options.mode)
    ? options.mode
    : DEFAULT_SHELL_MODE;
  const initialThemeId: DesktopTheme['id'] =
    DESKTOP_THEMES.some((t) => t.id === options.themeId)
      ? (options.themeId as DesktopTheme['id'])
      : 'win311-classic';
  const repoUrl = options.repoUrl ?? 'https://github.com/awesome-os/cap-desktop';
  const notebookUrl = options.notebookUrl ?? 'https://awesome-os.github.io/cap-notebook/';
  const installerUrl = options.installerUrl ?? 'https://awesome-os.github.io/installer/';

  const safeTitle = escapeHtml(title);
  const safeRepoUrl = escapeHtml(repoUrl);

  const embeddedConfig = safeJsonForScript({
    initialMode,
    initialThemeId,
    shellModes: SHELL_MODES,
    programGroups: PROGRAM_GROUPS,
    themes: DESKTOP_THEMES,
    links: {
      repoUrl,
      notebookUrl,
      installerUrl,
    },
  });

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${safeTitle}</title>
  <style>
    :root {
      --desktop-bg: #008080;
      --chrome-bg: #c0c0c0;
      --surface-bg: #ffffff;
      --text-color: #111111;
      --muted-color: #444444;
      --title-active-bg: #000080;
      --title-active-fg: #ffffff;
      --title-inactive-bg: #808080;
      --title-inactive-fg: #e0e0e0;
      --border-light: #ffffff;
      --border-dark: #808080;
      --border-shadow: #000000;
      --accent: #000080;
      --font-size: 13px;
      --ui-font: "Segoe UI", "MS Sans Serif", Tahoma, Arial, sans-serif;
      --mono-font: "Cascadia Mono", "Consolas", "Courier New", monospace;
    }

    * { box-sizing: border-box; }

    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: var(--desktop-bg);
      color: var(--text-color);
      font-family: var(--ui-font);
      font-size: var(--font-size);
      user-select: none;
    }

    body[data-theme="sunrise-mist"] .win-frame {
      backdrop-filter: blur(14px);
      border-radius: 10px;
      box-shadow: 0 18px 42px rgba(0, 0, 0, 0.52);
    }

    body[data-theme="sunrise-mist"] .win-titlebar {
      border-radius: 8px 8px 0 0;
    }

    body[data-theme="high-contrast"] .win-frame {
      border: 2px solid #ffffff !important;
      box-shadow: none !important;
    }

    #desktop {
      position: relative;
      width: 100%;
      height: 100%;
      background: var(--desktop-bg);
      overflow: hidden;
    }

    /* Top Mode Indicator Strip (subtle, Win3.11 compatible) */
    #desktop-banner {
      position: absolute;
      top: 8px;
      right: 10px;
      z-index: 2;
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 3px 8px;
      background: var(--chrome-bg);
      color: var(--text-color);
      border-top: 2px solid var(--border-light);
      border-left: 2px solid var(--border-light);
      border-right: 2px solid var(--border-shadow);
      border-bottom: 2px solid var(--border-shadow);
      font-size: 11px;
    }

    .badge {
      display: inline-block;
      padding: 1px 6px;
      font-weight: 700;
      background: var(--title-active-bg);
      color: var(--title-active-fg);
      border: 1px solid var(--border-shadow);
      font-size: 11px;
      letter-spacing: 0.02em;
    }

    /* Window Chrome */
    .win-frame {
      position: absolute;
      display: flex;
      flex-direction: column;
      background: var(--chrome-bg);
      color: var(--text-color);
      border-top: 2px solid var(--border-light);
      border-left: 2px solid var(--border-light);
      border-right: 2px solid var(--border-shadow);
      border-bottom: 2px solid var(--border-shadow);
      box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.35);
      min-width: 240px;
      min-height: 160px;
      overflow: hidden;
    }

    .win-frame.minimized {
      display: none;
    }

    .win-frame.maximized {
      left: 0 !important;
      top: 0 !important;
      width: 100% !important;
      height: calc(100% - 54px) !important;
    }

    .win-titlebar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 3px 5px;
      background: var(--title-inactive-bg);
      color: var(--title-inactive-fg);
      font-weight: 700;
      font-size: 12px;
      cursor: move;
      border-bottom: 1px solid var(--border-shadow);
      flex-shrink: 0;
    }

    .win-frame.active .win-titlebar {
      background: var(--title-active-bg);
      color: var(--title-active-fg);
    }

    .win-title {
      display: flex;
      align-items: center;
      gap: 5px;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }

    .win-controls {
      display: flex;
      align-items: center;
      gap: 2px;
      flex-shrink: 0;
    }

    .win-btn {
      width: 20px;
      height: 18px;
      padding: 0;
      font-size: 11px;
      font-weight: 700;
      line-height: 1;
      background: var(--chrome-bg);
      color: var(--text-color);
      border-top: 2px solid var(--border-light);
      border-left: 2px solid var(--border-light);
      border-right: 2px solid var(--border-shadow);
      border-bottom: 2px solid var(--border-shadow);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .win-btn:active {
      border-top: 2px solid var(--border-shadow);
      border-left: 2px solid var(--border-shadow);
      border-right: 2px solid var(--border-light);
      border-bottom: 2px solid var(--border-light);
    }

    .win-menubar {
      display: flex;
      gap: 10px;
      padding: 2px 8px;
      background: var(--chrome-bg);
      border-bottom: 1px solid var(--border-dark);
      font-size: 12px;
      flex-shrink: 0;
    }

    .win-menubar button, .win-toolbar button, .ui-btn {
      font-family: inherit;
      font-size: 12px;
      padding: 2px 8px;
      background: var(--chrome-bg);
      color: var(--text-color);
      border-top: 2px solid var(--border-light);
      border-left: 2px solid var(--border-light);
      border-right: 2px solid var(--border-shadow);
      border-bottom: 2px solid var(--border-shadow);
      cursor: pointer;
    }

    .win-menubar button:active, .win-toolbar button:active, .ui-btn:active {
      border-top: 2px solid var(--border-shadow);
      border-left: 2px solid var(--border-shadow);
      border-right: 2px solid var(--border-light);
      border-bottom: 2px solid var(--border-light);
    }

    .win-menubar button {
      border: 1px solid transparent;
      padding: 1px 6px;
      background: transparent;
    }

    .win-menubar button:hover {
      background: var(--title-active-bg);
      color: var(--title-active-fg);
    }

    .win-body {
      flex: 1;
      overflow: auto;
      background: var(--surface-bg);
      color: var(--text-color);
      border-top: 2px solid var(--border-dark);
      border-left: 2px solid var(--border-dark);
      border-right: 2px solid var(--border-light);
      border-bottom: 2px solid var(--border-light);
      margin: 3px;
      user-select: text;
    }

    .win-statusbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 2px 8px;
      font-size: 11px;
      color: var(--muted-color);
      background: var(--chrome-bg);
      border-top: 1px solid var(--border-dark);
      flex-shrink: 0;
    }

    .win-resize-handle {
      position: absolute;
      right: 1px;
      bottom: 1px;
      width: 14px;
      height: 14px;
      cursor: nwse-resize;
      background: linear-gradient(
        135deg,
        transparent 0%,
        transparent 45%,
        var(--border-dark) 45%,
        var(--border-dark) 55%,
        transparent 55%,
        transparent 70%,
        var(--border-dark) 70%,
        var(--border-dark) 82%,
        transparent 82%
      );
      z-index: 3;
    }

    /* Minimized Dock */
    #minimized-dock {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      min-height: 52px;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 5px 10px;
      z-index: 1000;
      pointer-events: none;
    }

    .min-icon {
      pointer-events: auto;
      width: 112px;
      padding: 4px 6px;
      display: flex;
      align-items: center;
      gap: 6px;
      background: var(--chrome-bg);
      color: var(--text-color);
      border-top: 2px solid var(--border-light);
      border-left: 2px solid var(--border-light);
      border-right: 2px solid var(--border-shadow);
      border-bottom: 2px solid var(--border-shadow);
      cursor: pointer;
      font-size: 11px;
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    /* Program Manager */
    .pm-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(195px, 1fr));
      gap: 10px;
      padding: 10px;
      background: var(--surface-bg);
    }

    .pm-group {
      border: 2px groove var(--border-dark);
      background: var(--chrome-bg);
      color: var(--text-color);
      padding: 6px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .pm-group-header {
      font-weight: 700;
      font-size: 12px;
      padding: 2px 5px;
      background: var(--title-active-bg);
      color: var(--title-active-fg);
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .pm-items {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
      gap: 6px;
    }

    .pm-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 3px;
      padding: 6px 4px;
      background: var(--surface-bg);
      color: var(--text-color);
      border: 1px solid var(--border-dark);
      cursor: pointer;
      text-align: center;
      font-size: 11px;
    }

    .pm-item:hover, .pm-item:focus {
      outline: 2px dotted var(--accent);
      outline-offset: -3px;
    }

    .pm-item-icon {
      font-size: 22px;
      line-height: 1.1;
    }

    .pm-launch-btn {
      margin-top: 2px;
      font-size: 10px;
      padding: 1px 5px;
      background: var(--chrome-bg);
      color: var(--text-color);
      border: 1px solid var(--border-shadow);
      cursor: pointer;
    }

    /* File Manager */
    .fm-wrap {
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .win-toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 5px;
      padding: 5px 6px;
      background: var(--chrome-bg);
      border-bottom: 1px solid var(--border-dark);
      flex-shrink: 0;
    }

    .fm-list {
      flex: 1;
      overflow: auto;
      padding: 4px;
    }

    .fm-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 12px;
    }

    .fm-table th, .fm-table td {
      padding: 4px 6px;
      text-align: left;
      border-bottom: 1px solid rgba(128, 128, 128, 0.3);
    }

    .fm-table tr.selected {
      background: var(--title-active-bg);
      color: var(--title-active-fg);
    }

    .fm-table tbody tr {
      cursor: pointer;
    }

    /* Notepad */
    .notepad-wrap {
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .notepad-textarea {
      flex: 1;
      width: 100%;
      border: none;
      outline: none;
      resize: none;
      padding: 8px;
      font-family: var(--mono-font);
      font-size: inherit;
      background: var(--surface-bg);
      color: var(--text-color);
      user-select: text;
    }

    /* Terminal */
    .term-wrap {
      display: flex;
      flex-direction: column;
      height: 100%;
      background: #0c0c0c;
      color: #e8e8e8;
      font-family: var(--mono-font);
      font-size: 12px;
    }

    .term-output {
      flex: 1;
      overflow: auto;
      padding: 8px;
      white-space: pre-wrap;
      word-break: break-word;
      line-height: 1.4;
      user-select: text;
    }

    .term-input-row {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 5px 8px;
      border-top: 1px solid #333;
      background: #151515;
    }

    .term-prompt {
      color: #55ff55;
      font-weight: 700;
      flex-shrink: 0;
    }

    .term-input {
      flex: 1;
      background: transparent;
      border: none;
      outline: none;
      color: #ffffff;
      font-family: inherit;
      font-size: inherit;
    }

    /* Control Panel */
    .cp-wrap {
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .cp-section {
      border: 1px solid var(--border-dark);
      padding: 10px;
      background: var(--chrome-bg);
      color: var(--text-color);
    }

    .cp-section h3 {
      margin: 0 0 8px 0;
      font-size: 13px;
    }

    .cp-theme-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(145px, 1fr));
      gap: 8px;
    }

    .cp-card {
      padding: 8px;
      border: 2px solid var(--border-dark);
      background: var(--surface-bg);
      color: var(--text-color);
      cursor: pointer;
      text-align: left;
    }

    .cp-card.active {
      border-color: var(--accent);
      box-shadow: 0 0 0 2px var(--accent) inset;
    }

    .cp-swatch {
      height: 18px;
      border: 1px solid #000;
      margin-bottom: 5px;
    }

    /* Calculator */
    .calc-wrap {
      padding: 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      height: 100%;
      background: var(--chrome-bg);
    }

    .calc-display {
      background: var(--surface-bg);
      color: var(--text-color);
      border-top: 2px solid var(--border-dark);
      border-left: 2px solid var(--border-dark);
      border-right: 2px solid var(--border-light);
      border-bottom: 2px solid var(--border-light);
      padding: 8px 10px;
      text-align: right;
      font-family: var(--mono-font);
      font-size: 20px;
      font-weight: 700;
      min-height: 40px;
    }

    .calc-keys {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 5px;
      flex: 1;
    }

    .calc-keys button {
      font-size: 14px;
      font-weight: 700;
    }

    /* Clock */
    .clock-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 14px;
      height: 100%;
      background: var(--surface-bg);
      color: var(--text-color);
    }

    .clock-digital {
      font-family: var(--mono-font);
      font-size: 22px;
      font-weight: 700;
      padding: 4px 12px;
      border: 2px inset var(--border-dark);
      background: var(--chrome-bg);
      color: var(--text-color);
    }

    /* Help */
    .help-wrap {
      padding: 12px 16px;
      line-height: 1.5;
    }

    .help-wrap h2, .help-wrap h3 {
      margin: 10px 0 6px;
    }

    .help-wrap a {
      color: var(--accent);
      font-weight: 600;
    }

    .input-inline {
      font-family: inherit;
      font-size: 12px;
      padding: 2px 5px;
      background: var(--surface-bg);
      color: var(--text-color);
      border: 1px solid var(--border-dark);
    }
  </style>
</head>
<body data-theme="${initialThemeId}" data-mode="${initialMode}">
  <div id="desktop" aria-label="Awesome-OS Windows 3.11 Parity Desktop">
    <div id="desktop-banner">
      <span>Awesome-OS Desktop</span>
      <span id="mode-badge" class="badge">${initialMode}</span>
      <a href="${safeRepoUrl}" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;">GitHub</a>
    </div>
    <div id="windows-layer"></div>
    <div id="minimized-dock" aria-label="Minimized Windows"></div>
  </div>

  <script>
    (() => {
      const CONFIG = ${embeddedConfig};
      const VFS_STORAGE_KEY = 'awesome-os.cap-desktop.vfs.v1';
      const PREFS_STORAGE_KEY = 'awesome-os.cap-desktop.prefs.v1';

      const SEED_VFS = {
        'README.txt': [
          'Awesome-OS Desktop Shell (Phase 1: Windows 3.11 Parity)',
          '======================================================',
          '',
          'Welcome to Awesome-OS cap-desktop!',
          'This single-file desktop runs 100% locally in your browser.',
          '',
          'Try these apps:',
          '- Program Manager: launch apps from Main, Accessories, Everyday Guides, Forensic & Security',
          '- File Manager: create, rename, delete, or open files in Notepad',
          '- Notepad: edit files saved to the shared persistent virtual filesystem',
          '- Terminal: type "help" to explore ls, cat, mkdir, write, rm, date, version, whoami',
          '- Control Panel: switch themes (win311-classic, sunrise-mist, high-contrast)',
          '- Calculator & Clock: everyday desktop accessories',
          '',
          'Everyday Guides: ' + CONFIG.links.notebookUrl,
          'Installer:       ' + CONFIG.links.installerUrl,
        ].join('\\n'),
        'welcome.md': [
          '# Welcome to Awesome-OS',
          '',
          'This desktop begins with clean Windows 3.11 parity and evolves toward Liquid Glass.',
          '',
          '## Quick Keyboard Shortcuts',
          '- Alt+Tab: Cycle active window',
          '- Alt+F4:  Close active window',
        ].join('\\n'),
        'notes/': null,
        'notes/ideas.txt': [
          'Ideas for Awesome-OS:',
          '1. Try switching to Sunrise Mist in Control Panel.',
          '2. Run "ls" and "cat welcome.md" in Terminal.',
          '3. Create a new file in File Manager and edit it in Notepad.',
        ].join('\\n'),
      };

      function loadVfs() {
        try {
          const raw = localStorage.getItem(VFS_STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object') return parsed;
          }
        } catch {}
        return { ...SEED_VFS };
      }

      let vfs = loadVfs();
      function saveVfs() {
        try {
          localStorage.setItem(VFS_STORAGE_KEY, JSON.stringify(vfs));
        } catch {}
      }

      function normalizePath(path) {
        return String(path || '').replace(/^\\/+/, '').replace(/\\\\/g, '/').trim();
      }

      function isDirPath(path) {
        return path.endsWith('/') && vfs[path] === null;
      }

      function listVfsEntries() {
        return Object.keys(vfs).sort((a, b) => a.localeCompare(b));
      }

      function loadPrefs() {
        const defaults = {
          themeId: CONFIG.initialThemeId,
          mode: CONFIG.initialMode,
          fontSize: 13,
        };
        try {
          const raw = localStorage.getItem(PREFS_STORAGE_KEY);
          if (raw) {
            const p = JSON.parse(raw);
            return {
              themeId: CONFIG.themes.some((t) => t.id === p.themeId) ? p.themeId : defaults.themeId,
              mode: CONFIG.shellModes.includes(p.mode) ? p.mode : defaults.mode,
              fontSize: Number(p.fontSize) >= 11 && Number(p.fontSize) <= 18 ? Number(p.fontSize) : defaults.fontSize,
            };
          }
        } catch {}
        return defaults;
      }

      let prefs = loadPrefs();
      function savePrefs() {
        try {
          localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
        } catch {}
      }

      function applyPrefs() {
        const theme = CONFIG.themes.find((t) => t.id === prefs.themeId) || CONFIG.themes[0];
        const root = document.documentElement;
        root.style.setProperty('--desktop-bg', theme.desktopBg);
        root.style.setProperty('--chrome-bg', theme.chromeBg);
        root.style.setProperty('--surface-bg', theme.surfaceBg);
        root.style.setProperty('--text-color', theme.text);
        root.style.setProperty('--muted-color', theme.mutedText);
        root.style.setProperty('--title-active-bg', theme.titlebarActiveBg);
        root.style.setProperty('--title-active-fg', theme.titlebarActiveText);
        root.style.setProperty('--title-inactive-bg', theme.titlebarInactiveBg);
        root.style.setProperty('--title-inactive-fg', theme.titlebarInactiveText);
        root.style.setProperty('--border-light', theme.borderLight);
        root.style.setProperty('--border-dark', theme.borderDark);
        root.style.setProperty('--border-shadow', theme.borderShadow);
        root.style.setProperty('--accent', theme.accent);
        root.style.setProperty('--font-size', prefs.fontSize + 'px');
        document.body.dataset.theme = theme.id;
        document.body.dataset.mode = prefs.mode;
        const badge = document.getElementById('mode-badge');
        if (badge) badge.textContent = prefs.mode;
      }

      // Window Manager
      const windowsLayer = document.getElementById('windows-layer');
      const minimizedDock = document.getElementById('minimized-dock');
      let zCounter = 10;
      const windows = new Map();
      let activeWindowId = null;

      function focusWindow(id) {
        const win = windows.get(id);
        if (!win) return;
        if (win.minimized) {
          win.minimized = false;
          win.el.classList.remove('minimized');
          renderMinimizedDock();
        }
        activeWindowId = id;
        zCounter += 1;
        win.el.style.zIndex = String(zCounter);
        for (const [wid, w] of windows) {
          w.el.classList.toggle('active', wid === id);
        }
      }

      function minimizeWindow(id) {
        const win = windows.get(id);
        if (!win) return;
        win.minimized = true;
        win.el.classList.add('minimized');
        win.el.classList.remove('active');
        if (activeWindowId === id) {
          activeWindowId = null;
          const next = [...windows.values()].filter((w) => !w.minimized).sort((a, b) => Number(b.el.style.zIndex) - Number(a.el.style.zIndex))[0];
          if (next) focusWindow(next.id);
        }
        renderMinimizedDock();
      }

      function toggleMaximizeWindow(id) {
        const win = windows.get(id);
        if (!win) return;
        win.maximized = !win.maximized;
        win.el.classList.toggle('maximized', win.maximized);
        win.maxBtn.textContent = win.maximized ? '❐' : '□';
        win.maxBtn.title = win.maximized ? 'Restore' : 'Maximize';
        focusWindow(id);
      }

      function closeWindow(id) {
        const win = windows.get(id);
        if (!win) return;
        if (win.onClose) win.onClose();
        win.el.remove();
        windows.delete(id);
        if (activeWindowId === id) {
          activeWindowId = null;
          const next = [...windows.values()].filter((w) => !w.minimized).sort((a, b) => Number(b.el.style.zIndex) - Number(a.el.style.zIndex))[0];
          if (next) focusWindow(next.id);
        }
        renderMinimizedDock();
      }

      function renderMinimizedDock() {
        minimizedDock.innerHTML = '';
        for (const win of windows.values()) {
          if (!win.minimized) continue;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'min-icon';
          btn.title = 'Double-click to restore ' + win.title;
          btn.innerHTML = '<span>' + win.icon + '</span><span>' + escapeText(win.title) + '</span>';
          btn.ondblclick = () => focusWindow(win.id);
          btn.onclick = () => focusWindow(win.id);
          minimizedDock.appendChild(btn);
        }
      }

      function escapeText(str) {
        return String(str)
          .replaceAll('&', '&amp;')
          .replaceAll('<', '&lt;')
          .replaceAll('>', '&gt;')
          .replaceAll('"', '&quot;')
          .replaceAll("'", '&#39;');
      }

      function createWindow(opts) {
        if (windows.has(opts.id)) {
          focusWindow(opts.id);
          if (opts.onReuse) opts.onReuse(windows.get(opts.id));
          return windows.get(opts.id);
        }

        const el = document.createElement('section');
        el.className = 'win-frame';
        el.dataset.winId = opts.id;
        el.style.left = (opts.left ?? 40) + 'px';
        el.style.top = (opts.top ?? 38) + 'px';
        el.style.width = (opts.width ?? 520) + 'px';
        el.style.height = (opts.height ?? 360) + 'px';

        const titlebar = document.createElement('div');
        titlebar.className = 'win-titlebar';
        titlebar.innerHTML =
          '<div class="win-title"><span>' + opts.icon + '</span><span class="win-title-text">' + escapeText(opts.title) + '</span></div>' +
          '<div class="win-controls">' +
          '<button type="button" class="win-btn win-min" title="Minimize">_</button>' +
          '<button type="button" class="win-btn win-max" title="Maximize">□</button>' +
          '<button type="button" class="win-btn win-close" title="Close">×</button>' +
          '</div>';

        const body = document.createElement('div');
        body.className = 'win-body';

        const statusbar = document.createElement('div');
        statusbar.className = 'win-statusbar';
        statusbar.textContent = opts.status ?? 'Ready';

        const resizeHandle = document.createElement('div');
        resizeHandle.className = 'win-resize-handle';

        el.appendChild(titlebar);
        if (opts.menubar) el.appendChild(opts.menubar);
        el.appendChild(body);
        el.appendChild(statusbar);
        el.appendChild(resizeHandle);
        windowsLayer.appendChild(el);

        const win = {
          id: opts.id,
          title: opts.title,
          icon: opts.icon,
          el,
          body,
          statusbar,
          titleTextEl: titlebar.querySelector('.win-title-text'),
          maxBtn: titlebar.querySelector('.win-max'),
          minimized: false,
          maximized: false,
          onClose: opts.onClose || null,
          setStatus(text) {
            statusbar.textContent = text;
          },
          setTitle(nextTitle) {
            win.title = nextTitle;
            win.titleTextEl.textContent = nextTitle;
            renderMinimizedDock();
          },
        };

        el.addEventListener('mousedown', () => focusWindow(win.id));
        titlebar.querySelector('.win-min').addEventListener('click', (e) => { e.stopPropagation(); minimizeWindow(win.id); });
        titlebar.querySelector('.win-max').addEventListener('click', (e) => { e.stopPropagation(); toggleMaximizeWindow(win.id); });
        titlebar.querySelector('.win-close').addEventListener('click', (e) => { e.stopPropagation(); closeWindow(win.id); });
        titlebar.addEventListener('dblclick', (e) => {
          if (e.target.closest('.win-controls')) return;
          toggleMaximizeWindow(win.id);
        });

        // Drag to move
        titlebar.addEventListener('mousedown', (e) => {
          if (e.target.closest('.win-controls') || win.maximized) return;
          focusWindow(win.id);
          const startX = e.clientX;
          const startY = e.clientY;
          const origLeft = el.offsetLeft;
          const origTop = el.offsetTop;

          const onMove = (ev) => {
            const nextLeft = Math.max(-el.offsetWidth + 80, origLeft + ev.clientX - startX);
            const nextTop = Math.max(0, Math.min(window.innerHeight - 60, origTop + ev.clientY - startY));
            el.style.left = nextLeft + 'px';
            el.style.top = nextTop + 'px';
          };
          const onUp = () => {
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('mouseup', onUp);
          };
          window.addEventListener('mousemove', onMove);
          window.addEventListener('mouseup', onUp);
        });

        // Drag bottom-right to resize
        resizeHandle.addEventListener('mousedown', (e) => {
          e.stopPropagation();
          if (win.maximized) return;
          focusWindow(win.id);
          const startX = e.clientX;
          const startY = e.clientY;
          const origW = el.offsetWidth;
          const origH = el.offsetHeight;

          const onMove = (ev) => {
            el.style.width = Math.max(240, origW + ev.clientX - startX) + 'px';
            el.style.height = Math.max(160, origH + ev.clientY - startY) + 'px';
          };
          const onUp = () => {
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('mouseup', onUp);
          };
          window.addEventListener('mousemove', onMove);
          window.addEventListener('mouseup', onUp);
        });

        windows.set(win.id, win);
        focusWindow(win.id);
        return win;
      }

      // Keyboard shortcuts: Alt+Tab cycle, Alt+F4 close
      window.addEventListener('keydown', (e) => {
        if (e.altKey && e.key === 'Tab') {
          e.preventDefault();
          const list = [...windows.values()];
          if (list.length === 0) return;
          const idx = list.findIndex((w) => w.id === activeWindowId);
          const next = list[(idx + 1) % list.length];
          focusWindow(next.id);
        } else if (e.altKey && e.key === 'F4') {
          e.preventDefault();
          if (activeWindowId) closeWindow(activeWindowId);
        }
      });

      // Broadcast VFS refreshes to open File Manager windows
      const vfsListeners = new Set();
      function notifyVfsChanged() {
        saveVfs();
        for (const fn of vfsListeners) fn();
      }

      // App 1: Program Manager
      function openProgramManager() {
        const win = createWindow({
          id: 'program-manager',
          title: 'Program Manager',
          icon: '🖥️',
          left: 24,
          top: 34,
          width: Math.min(720, window.innerWidth - 48),
          height: Math.min(470, window.innerHeight - 104),
          status: 'Awesome-OS Phase 1 — Windows 3.11 Parity | Double-click or click Launch',
        });

        const grid = document.createElement('div');
        grid.className = 'pm-grid';

        for (const group of CONFIG.programGroups) {
          const card = document.createElement('div');
          card.className = 'pm-group';

          const header = document.createElement('div');
          header.className = 'pm-group-header';
          header.textContent = group.icon + ' ' + group.title;
          card.appendChild(header);

          const itemsDiv = document.createElement('div');
          itemsDiv.className = 'pm-items';

          for (const item of group.items) {
            const tile = document.createElement('div');
            tile.className = 'pm-item';
            tile.tabIndex = 0;
            tile.title = item.description;
            tile.innerHTML =
              '<div class="pm-item-icon">' + item.icon + '</div>' +
              '<div>' + escapeText(item.label) + '</div>' +
              '<button type="button" class="pm-launch-btn">Launch</button>';

            const launch = () => launchProgramItem(item);
            tile.addEventListener('dblclick', launch);
            tile.querySelector('.pm-launch-btn').addEventListener('click', (e) => {
              e.stopPropagation();
              launch();
            });
            tile.addEventListener('keydown', (e) => {
              if (e.key === 'Enter') launch();
            });
            itemsDiv.appendChild(tile);
          }

          card.appendChild(itemsDiv);
          grid.appendChild(card);
        }

        win.body.innerHTML = '';
        win.body.appendChild(grid);
      }

      function launchProgramItem(item) {
        if (item.kind === 'link') {
          window.open(item.target, '_blank', 'noopener');
          return;
        }
        if (item.kind === 'info') {
          openInfoWindow(item);
          return;
        }
        switch (item.target) {
          case 'file-manager': openFileManager(); break;
          case 'notepad': openNotepad(); break;
          case 'terminal': openTerminal(); break;
          case 'control-panel': openControlPanel(); break;
          case 'calculator': openCalculator(); break;
          case 'clock': openClock(); break;
          case 'help': openHelp(); break;
          default: break;
        }
      }

      function openInfoWindow(item) {
        const win = createWindow({
          id: 'info-' + item.target,
          title: item.label + ' — Capability Info',
          icon: item.icon,
          left: 110,
          top: 90,
          width: 420,
          height: 230,
          status: 'Forensic & Security Reference',
        });
        win.body.innerHTML =
          '<div class="help-wrap">' +
          '<h3>' + item.icon + ' ' + escapeText(item.label) + '</h3>' +
          '<p>' + escapeText(item.description) + '</p>' +
          '<p>Repository: <a href="https://github.com/awesome-os/' + encodeURIComponent(item.target) + '" target="_blank" rel="noopener">https://github.com/awesome-os/' + escapeText(item.target) + '</a></p>' +
          '<p>Guides: <a href="' + escapeText(CONFIG.links.notebookUrl) + '" target="_blank" rel="noopener">Awesome-OS Notebooks</a></p>' +
          '</div>';
      }

      // App 2: File Manager
      function openFileManager() {
        let selectedPath = null;
        const win = createWindow({
          id: 'file-manager',
          title: 'File Manager',
          icon: '📁',
          left: 72,
          top: 62,
          width: 560,
          height: 360,
          status: 'Shared localStorage virtual filesystem',
          onClose() {
            vfsListeners.delete(renderList);
          },
        });

        const wrap = document.createElement('div');
        wrap.className = 'fm-wrap';

        const toolbar = document.createElement('div');
        toolbar.className = 'win-toolbar';
        toolbar.innerHTML =
          '<button type="button" data-act="new-file">+ File</button>' +
          '<button type="button" data-act="new-folder">+ Folder</button>' +
          '<button type="button" data-act="open">Open in Notepad</button>' +
          '<button type="button" data-act="rename">Rename</button>' +
          '<button type="button" data-act="delete">Delete</button>' +
          '<button type="button" data-act="refresh">Refresh</button>';

        const listDiv = document.createElement('div');
        listDiv.className = 'fm-list';

        wrap.appendChild(toolbar);
        wrap.appendChild(listDiv);
        win.body.innerHTML = '';
        win.body.appendChild(wrap);

        function renderList() {
          const entries = listVfsEntries();
          const table = document.createElement('table');
          table.className = 'fm-table';
          table.innerHTML = '<thead><tr><th>Name</th><th>Type</th><th>Size</th></tr></thead>';
          const tbody = document.createElement('tbody');

          for (const key of entries) {
            const isDir = isDirPath(key);
            const tr = document.createElement('tr');
            if (key === selectedPath) tr.classList.add('selected');
            const size = isDir ? '—' : String((vfs[key] ?? '').length) + ' B';
            tr.innerHTML =
              '<td>' + (isDir ? '📁 ' : '📄 ') + escapeText(key) + '</td>' +
              '<td>' + (isDir ? 'Folder' : 'File') + '</td>' +
              '<td>' + size + '</td>';
            tr.onclick = () => {
              selectedPath = key;
              renderList();
              win.setStatus('Selected: ' + key);
            };
            tr.ondblclick = () => {
              if (!isDir) openNotepad(key);
            };
            tbody.appendChild(tr);
          }

          table.appendChild(tbody);
          listDiv.innerHTML = '';
          listDiv.appendChild(table);
          win.setStatus(entries.length + ' item(s) in virtual filesystem');
        }

        toolbar.addEventListener('click', (e) => {
          const btn = e.target.closest('button');
          if (!btn) return;
          const act = btn.dataset.act;
          if (act === 'new-file') {
            const raw = window.prompt('New file path (e.g. notes/todo.txt):', 'untitled.txt');
            if (!raw) return;
            const p = normalizePath(raw).replace(/\\/+$/, '');
            if (!p) return;
            if (vfs[p] !== undefined) {
              window.alert('File already exists: ' + p);
              return;
            }
            vfs[p] = '';
            selectedPath = p;
            notifyVfsChanged();
            openNotepad(p);
          } else if (act === 'new-folder') {
            const raw = window.prompt('New folder name:', 'projects');
            if (!raw) return;
            let p = normalizePath(raw).replace(/\\/+$/, '') + '/';
            if (p === '/') return;
            vfs[p] = null;
            selectedPath = p;
            notifyVfsChanged();
          } else if (act === 'open') {
            if (!selectedPath || isDirPath(selectedPath)) {
              window.alert('Select a file first.');
              return;
            }
            openNotepad(selectedPath);
          } else if (act === 'rename') {
            if (!selectedPath) {
              window.alert('Select a file or folder first.');
              return;
            }
            const isDir = isDirPath(selectedPath);
            const nextRaw = window.prompt('Rename to:', selectedPath);
            if (!nextRaw) return;
            const nextPath = isDir
              ? normalizePath(nextRaw).replace(/\\/+$/, '') + '/'
              : normalizePath(nextRaw).replace(/\\/+$/, '');
            if (!nextPath || nextPath === selectedPath) return;
            vfs[nextPath] = vfs[selectedPath];
            delete vfs[selectedPath];
            selectedPath = nextPath;
            notifyVfsChanged();
          } else if (act === 'delete') {
            if (!selectedPath) {
              window.alert('Select a file or folder first.');
              return;
            }
            if (!window.confirm('Delete "' + selectedPath + '"?')) return;
            delete vfs[selectedPath];
            selectedPath = null;
            notifyVfsChanged();
          } else if (act === 'refresh') {
            renderList();
          }
        });

        vfsListeners.add(renderList);
        renderList();
      }

      // App 3: Notepad
      let notepadCurrentFile = null;
      function openNotepad(filePath) {
        const win = createWindow({
          id: 'notepad',
          title: 'Notepad',
          icon: '📝',
          left: 112,
          top: 78,
          width: 520,
          height: 360,
          status: 'Ready',
          onReuse() {
            if (filePath) loadFileIntoNotepad(filePath);
          },
        });

        let textarea = win.body.querySelector('textarea');
        if (!textarea) {
          const wrap = document.createElement('div');
          wrap.className = 'notepad-wrap';

          const toolbar = document.createElement('div');
          toolbar.className = 'win-toolbar';
          toolbar.innerHTML =
            '<button type="button" data-act="new">New</button>' +
            '<button type="button" data-act="open">Open...</button>' +
            '<button type="button" data-act="save">Save</button>' +
            '<button type="button" data-act="save-as">Save As...</button>';

          textarea = document.createElement('textarea');
          textarea.className = 'notepad-textarea';
          textarea.spellcheck = false;

          wrap.appendChild(toolbar);
          wrap.appendChild(textarea);
          win.body.innerHTML = '';
          win.body.appendChild(wrap);

          toolbar.addEventListener('click', (e) => {
            const btn = e.target.closest('button');
            if (!btn) return;
            const act = btn.dataset.act;
            if (act === 'new') {
              notepadCurrentFile = null;
              textarea.value = '';
              win.setTitle('Notepad — Untitled');
              win.setStatus('New buffer');
            } else if (act === 'open') {
              const files = listVfsEntries().filter((k) => !isDirPath(k));
              const choice = window.prompt('Open file (' + files.join(', ') + '):', files[0] || 'README.txt');
              if (!choice) return;
              const p = normalizePath(choice);
              if (vfs[p] === undefined || isDirPath(p)) {
                window.alert('File not found: ' + p);
                return;
              }
              loadFileIntoNotepad(p);
            } else if (act === 'save') {
              const target = notepadCurrentFile || normalizePath(window.prompt('Save file as:', 'untitled.txt') || '');
              if (!target) return;
              vfs[target] = textarea.value;
              notepadCurrentFile = target;
              notifyVfsChanged();
              win.setTitle('Notepad — ' + target);
              win.setStatus('Saved ' + target + ' (' + textarea.value.length + ' B)');
            } else if (act === 'save-as') {
              const target = normalizePath(window.prompt('Save file as:', notepadCurrentFile || 'copy.txt') || '');
              if (!target) return;
              vfs[target] = textarea.value;
              notepadCurrentFile = target;
              notifyVfsChanged();
              win.setTitle('Notepad — ' + target);
              win.setStatus('Saved ' + target + ' (' + textarea.value.length + ' B)');
            }
          });
        }

        function loadFileIntoNotepad(path) {
          const p = normalizePath(path);
          if (vfs[p] === undefined || isDirPath(p)) return;
          notepadCurrentFile = p;
          textarea.value = String(vfs[p] ?? '');
          win.setTitle('Notepad — ' + p);
          win.setStatus('Opened ' + p + ' (' + textarea.value.length + ' B)');
        }

        if (filePath) {
          loadFileIntoNotepad(filePath);
        } else if (!notepadCurrentFile) {
          loadFileIntoNotepad('README.txt');
        }
      }

      // App 4: Terminal (Prompt)
      function openTerminal() {
        const win = createWindow({
          id: 'terminal',
          title: 'Terminal (Prompt)',
          icon: '⬛',
          left: 140,
          top: 96,
          width: 560,
          height: 350,
          status: 'Type help for available commands',
        });

        const wrap = document.createElement('div');
        wrap.className = 'term-wrap';

        const output = document.createElement('div');
        output.className = 'term-output';

        const inputRow = document.createElement('div');
        inputRow.className = 'term-input-row';
        inputRow.innerHTML = '<span class="term-prompt">A:\\&gt;</span><input type="text" class="term-input" autocomplete="off" aria-label="Terminal command" />';
        const input = inputRow.querySelector('.term-input');

        wrap.appendChild(output);
        wrap.appendChild(inputRow);
        win.body.innerHTML = '';
        win.body.appendChild(wrap);

        function print(line) {
          output.textContent += line + '\\n';
          output.scrollTop = output.scrollHeight;
        }

        print('Awesome-OS Command Prompt [Phase 1: Win 3.11 Parity]');
        print('Type "help" for a list of commands.\\n');

        function execCommand(raw) {
          const trimmed = raw.trim();
          print('A:\\\\> ' + trimmed);
          if (!trimmed) return;
          const parts = trimmed.split(/\\s+/);
          const cmd = parts[0].toLowerCase();
          const rest = parts.slice(1);

          switch (cmd) {
            case 'help':
              print('Commands: help, ls, cat <file>, mkdir <dir>, write <file> <text>, rm <file>, date, version, clear, whoami');
              break;
            case 'ls':
              print(listVfsEntries().join('\\n') || '(empty)');
              break;
            case 'cat': {
              const p = normalizePath(rest[0] || '');
              if (!p || vfs[p] === undefined || isDirPath(p)) {
                print('Error: file not found: ' + (p || '(missing path)'));
              } else {
                print(String(vfs[p]));
              }
              break;
            }
            case 'mkdir': {
              const rawDir = rest[0] || '';
              if (!rawDir) {
                print('Usage: mkdir <dir>');
              } else {
                const d = normalizePath(rawDir).replace(/\\/+$/, '') + '/';
                vfs[d] = null;
                notifyVfsChanged();
                print('Created folder ' + d);
              }
              break;
            }
            case 'write': {
              const p = normalizePath(rest[0] || '');
              const text = raw.trim().replace(/^\\S+\\s+\\S+\\s*/, '');
              if (!p) {
                print('Usage: write <file> <text>');
              } else {
                vfs[p] = text;
                notifyVfsChanged();
                print('Wrote ' + text.length + ' B to ' + p);
              }
              break;
            }
            case 'rm': {
              const p = normalizePath(rest[0] || '');
              if (!p || vfs[p] === undefined) {
                print('Error: not found: ' + (p || '(missing path)'));
              } else {
                delete vfs[p];
                notifyVfsChanged();
                print('Deleted ' + p);
              }
              break;
            }
            case 'date':
              print(new Date().toString());
              break;
            case 'version':
              print('Awesome-OS cap-desktop (io.github.awesome-os.cap-desktop) mode=' + prefs.mode + ' theme=' + prefs.themeId);
              break;
            case 'clear':
              output.textContent = '';
              break;
            case 'whoami':
              print('awesome-os-user@local (Phase 1 Win3.11 Parity)');
              break;
            default:
              print('Unknown command: ' + cmd + '. Type "help".');
              break;
          }
        }

        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            const val = input.value;
            input.value = '';
            execCommand(val);
          }
        });
        wrap.addEventListener('click', () => input.focus());
        input.focus();
      }

      // App 5: Control Panel
      function openControlPanel() {
        const win = createWindow({
          id: 'control-panel',
          title: 'Control Panel',
          icon: '🎛️',
          left: 160,
          top: 66,
          width: 520,
          height: 390,
          status: 'Customize theme, shell mode preview, and font size',
        });

        function render() {
          const wrap = document.createElement('div');
          wrap.className = 'cp-wrap';

          const themeSec = document.createElement('div');
          themeSec.className = 'cp-section';
          themeSec.innerHTML = '<h3>Desktop Theme</h3>';
          const themeGrid = document.createElement('div');
          themeGrid.className = 'cp-theme-grid';

          for (const t of CONFIG.themes) {
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'cp-card' + (prefs.themeId === t.id ? ' active' : '');
            card.innerHTML =
              '<div class="cp-swatch" style="background:' + t.desktopBg + ';"></div>' +
              '<strong>' + escapeText(t.name) + '</strong>' +
              '<div style="font-size:11px;opacity:0.8;margin-top:3px;">' + escapeText(t.description) + '</div>';
            card.onclick = () => {
              prefs.themeId = t.id;
              savePrefs();
              applyPrefs();
              render();
            };
            themeGrid.appendChild(card);
          }
          themeSec.appendChild(themeGrid);

          const modeSec = document.createElement('div');
          modeSec.className = 'cp-section';
          modeSec.innerHTML = '<h3>Shell Mode Preview Badge</h3>';
          const modeRow = document.createElement('div');
          modeRow.style.display = 'flex';
          modeRow.style.gap = '8px';
          for (const m of CONFIG.shellModes) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ui-btn';
            btn.textContent = (prefs.mode === m ? '● ' : '○ ') + m;
            btn.onclick = () => {
              prefs.mode = m;
              savePrefs();
              applyPrefs();
              render();
            };
            modeRow.appendChild(btn);
          }
          modeSec.appendChild(modeRow);

          const fontSec = document.createElement('div');
          fontSec.className = 'cp-section';
          fontSec.innerHTML =
            '<h3>Font Size (' + prefs.fontSize + 'px)</h3>' +
            '<input type="range" min="11" max="18" step="1" value="' + prefs.fontSize + '" style="width:100%;" />';
          fontSec.querySelector('input').addEventListener('input', (e) => {
            prefs.fontSize = Number(e.target.value);
            savePrefs();
            applyPrefs();
            fontSec.querySelector('h3').textContent = 'Font Size (' + prefs.fontSize + 'px)';
          });

          wrap.appendChild(themeSec);
          wrap.appendChild(modeSec);
          wrap.appendChild(fontSec);
          win.body.innerHTML = '';
          win.body.appendChild(wrap);
        }

        render();
      }

      // App 6: Calculator
      function openCalculator() {
        const win = createWindow({
          id: 'calculator',
          title: 'Calculator',
          icon: '🧮',
          left: 240,
          top: 90,
          width: 270,
          height: 310,
          status: '4-Function Calculator',
        });

        let current = '0';
        let acc = null;
        let op = null;
        let resetNext = false;

        const wrap = document.createElement('div');
        wrap.className = 'calc-wrap';

        const display = document.createElement('div');
        display.className = 'calc-display';
        display.textContent = current;

        const keys = document.createElement('div');
        keys.className = 'calc-keys';
        const layout = [
          '7', '8', '9', '/',
          '4', '5', '6', '*',
          '1', '2', '3', '-',
          'C', '0', '=', '+',
        ];

        function compute(a, b, operator) {
          if (operator === '+') return a + b;
          if (operator === '-') return a - b;
          if (operator === '*') return a * b;
          if (operator === '/') return b === 0 ? NaN : a / b;
          return b;
        }

        for (const k of layout) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ui-btn';
          btn.textContent = k;
          btn.onclick = () => {
            if (k === 'C') {
              current = '0';
              acc = null;
              op = null;
              resetNext = false;
            } else if (/^[0-9]$/.test(k)) {
              if (current === '0' || resetNext) {
                current = k;
                resetNext = false;
              } else {
                current += k;
              }
            } else if (k === '=') {
              if (op !== null && acc !== null) {
                const res = compute(acc, Number(current), op);
                current = Number.isFinite(res) ? String(Math.round(res * 1e9) / 1e9) : 'Error';
                acc = null;
                op = null;
                resetNext = true;
              }
            } else {
              const num = Number(current);
              if (acc !== null && op !== null && !resetNext) {
                const res = compute(acc, num, op);
                acc = Number.isFinite(res) ? res : 0;
                current = Number.isFinite(res) ? String(Math.round(res * 1e9) / 1e9) : 'Error';
              } else {
                acc = num;
              }
              op = k;
              resetNext = true;
            }
            display.textContent = current;
          };
          keys.appendChild(btn);
        }

        wrap.appendChild(display);
        wrap.appendChild(keys);
        win.body.innerHTML = '';
        win.body.appendChild(wrap);
      }

      // App 7: Clock (Digital + SVG Analog)
      function openClock() {
        let timerId = null;
        const win = createWindow({
          id: 'clock',
          title: 'Clock',
          icon: '🕒',
          left: 280,
          top: 100,
          width: 260,
          height: 300,
          status: 'Live Local Time',
          onClose() {
            if (timerId !== null) window.clearInterval(timerId);
          },
        });

        const wrap = document.createElement('div');
        wrap.className = 'clock-wrap';
        wrap.innerHTML =
          '<svg width="160" height="160" viewBox="0 0 120 120" aria-label="Analog Clock">' +
          '<circle cx="60" cy="60" r="56" fill="#ffffff" stroke="#000000" stroke-width="3" />' +
          '<circle cx="60" cy="60" r="2.5" fill="#000000" />' +
          '<g id="clock-ticks"></g>' +
          '<line id="hour-hand" x1="60" y1="60" x2="60" y2="30" stroke="#000000" stroke-width="4" stroke-linecap="round" />' +
          '<line id="minute-hand" x1="60" y1="60" x2="60" y2="18" stroke="#000080" stroke-width="2.5" stroke-linecap="round" />' +
          '<line id="second-hand" x1="60" y1="60" x2="60" y2="14" stroke="#cc0000" stroke-width="1.5" stroke-linecap="round" />' +
          '</svg>' +
          '<div class="clock-digital">00:00:00</div>';

        const ticks = wrap.querySelector('#clock-ticks');
        for (let i = 0; i < 12; i += 1) {
          const angle = (i * 30) * Math.PI / 180;
          const x1 = 60 + Math.sin(angle) * 46;
          const y1 = 60 - Math.cos(angle) * 46;
          const x2 = 60 + Math.sin(angle) * 52;
          const y2 = 60 - Math.cos(angle) * 52;
          const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
          line.setAttribute('x1', x1.toFixed(1));
          line.setAttribute('y1', y1.toFixed(1));
          line.setAttribute('x2', x2.toFixed(1));
          line.setAttribute('y2', y2.toFixed(1));
          line.setAttribute('stroke', '#000000');
          line.setAttribute('stroke-width', i % 3 === 0 ? '2.5' : '1.2');
          ticks.appendChild(line);
        }

        const hourHand = wrap.querySelector('#hour-hand');
        const minuteHand = wrap.querySelector('#minute-hand');
        const secondHand = wrap.querySelector('#second-hand');
        const digital = wrap.querySelector('.clock-digital');

        function tick() {
          const now = new Date();
          const s = now.getSeconds();
          const m = now.getMinutes();
          const h = now.getHours();
          const sDeg = s * 6;
          const mDeg = m * 6 + s * 0.1;
          const hDeg = (h % 12) * 30 + m * 0.5;
          hourHand.setAttribute('transform', 'rotate(' + hDeg + ' 60 60)');
          minuteHand.setAttribute('transform', 'rotate(' + mDeg + ' 60 60)');
          secondHand.setAttribute('transform', 'rotate(' + sDeg + ' 60 60)');
          digital.textContent =
            String(h).padStart(2, '0') + ':' +
            String(m).padStart(2, '0') + ':' +
            String(s).padStart(2, '0');
        }

        win.body.innerHTML = '';
        win.body.appendChild(wrap);
        tick();
        timerId = window.setInterval(tick, 1000);
      }

      // App 8: Help / Everyday Guides
      function openHelp() {
        const win = createWindow({
          id: 'help',
          title: 'Help / Everyday Guides',
          icon: '❓',
          left: 130,
          top: 72,
          width: 490,
          height: 360,
          status: 'Awesome-OS Everyday Guides',
        });

        win.body.innerHTML =
          '<div class="help-wrap">' +
          '<h2>Awesome-OS Desktop — Phase 1 (Windows 3.11 Parity)</h2>' +
          '<p>This self-contained desktop shell runs directly in the browser with zero external dependencies.</p>' +
          '<h3>Included Applications</h3>' +
          '<ul>' +
          '<li><strong>Program Manager</strong>: Group launcher (double-click or click Launch).</li>' +
          '<li><strong>File Manager</strong>: Persistent <code>localStorage</code> virtual filesystem shared with Notepad &amp; Terminal.</li>' +
          '<li><strong>Notepad</strong>: Plain text editor with New / Open / Save / Save As.</li>' +
          '<li><strong>Terminal</strong>: Interactive prompt (<code>help</code>, <code>ls</code>, <code>cat</code>, <code>mkdir</code>, <code>write</code>, <code>rm</code>, <code>date</code>, <code>version</code>, <code>clear</code>, <code>whoami</code>).</li>' +
          '<li><strong>Control Panel</strong>: Switch themes (<code>win311-classic</code>, <code>sunrise-mist</code>, <code>high-contrast</code>), shell mode badge, and font size.</li>' +
          '<li><strong>Calculator</strong>: Working 4-function calculator.</li>' +
          '<li><strong>Clock</strong>: Digital and SVG analog clock.</li>' +
          '</ul>' +
          '<h3>Links</h3>' +
          '<ul>' +
          '<li><a href="' + escapeText(CONFIG.links.notebookUrl) + '" target="_blank" rel="noopener">Awesome-OS Everyday Guides &amp; Notebooks</a></li>' +
          '<li><a href="' + escapeText(CONFIG.links.installerUrl) + '" target="_blank" rel="noopener">Awesome-OS Installer</a></li>' +
          '<li><a href="' + escapeText(CONFIG.links.repoUrl) + '" target="_blank" rel="noopener">cap-desktop Source Repository</a></li>' +
          '</ul>' +
          '</div>';
      }

      applyPrefs();
      openProgramManager();
    })();
  </script>
</body>
</html>
`;
}
