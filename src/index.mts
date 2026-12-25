/**
 * @file src/index.mts
 * @description Awesome-OS Desktop Shell Capability — Full Shell Mode Ladder
 * (`win311` -> `classic95` -> `modern-glass` Liquid Glass).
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

export interface StorePortalItem {
  readonly id: string;
  readonly name: string;
  readonly icon: string;
  readonly category: string;
  readonly url: string;
  readonly repoUrl: string;
  readonly description: string;
}

export const CAPABILITY_STORE_CATALOG: readonly StorePortalItem[] = [
  {
    id: 'cap-notebook',
    name: 'Everyday Guides & Notebooks',
    icon: '📓',
    category: 'Learn',
    url: 'https://awesome-os.github.io/cap-notebook/',
    repoUrl: 'https://github.com/awesome-os/cap-notebook',
    description: 'Interactive guides and readable notebooks that walk you through Awesome-OS step by step.',
  },
  {
    id: 'cap-game-dna',
    name: 'Game DNA',
    icon: '🎮',
    category: 'Play & Explore',
    url: 'https://awesome-os.github.io/cap-game-dna/',
    repoUrl: 'https://github.com/awesome-os/cap-game-dna',
    description: 'Explore classic game mechanics, retro patterns, and playable interactive experiments in your browser.',
  },
  {
    id: 'cap-labels',
    name: 'Safety Labels',
    icon: '🏷️',
    category: 'Trust & Safety',
    url: 'https://github.com/awesome-os/cap-labels',
    repoUrl: 'https://github.com/awesome-os/cap-labels',
    description: 'Clear visual tags that help you tell personal notes, shared files, and sensitive records apart.',
  },
  {
    id: 'cap-noqtis',
    name: 'Noqtis Trust Vault',
    icon: '🔐',
    category: 'Trust & Safety',
    url: 'https://github.com/awesome-os/cap-noqtis',
    repoUrl: 'https://github.com/awesome-os/cap-noqtis',
    description: 'Future-ready privacy and digital signature tools built to keep your files verifiable over time.',
  },
  {
    id: 'cap-forensic',
    name: 'Forensic Inspector',
    icon: '🔎',
    category: 'Trust & Safety',
    url: 'https://github.com/awesome-os/cap-forensic',
    repoUrl: 'https://github.com/awesome-os/cap-forensic',
    description: 'Examine file timelines, checksums, and authenticity clues safely right inside your browser.',
  },
  {
    id: 'cap-rkanary',
    name: 'RKANary Health Check',
    icon: '🐤',
    category: 'System Care',
    url: 'https://github.com/awesome-os/cap-rkanary',
    repoUrl: 'https://github.com/awesome-os/cap-rkanary',
    description: 'Early-warning monitor that watches system health and highlights anything unusual before it becomes a problem.',
  },
  {
    id: 'cap-pacwiz',
    name: 'Setup Wizard',
    icon: '🪄',
    category: 'System Care',
    url: 'https://github.com/awesome-os/cap-pacwiz',
    repoUrl: 'https://github.com/awesome-os/cap-pacwiz',
    description: 'Guided setup helper that walks you through picking tools and configuring your workspace in plain English.',
  },
  {
    id: 'cap-t2-rivr',
    name: 'RIVR Companion',
    icon: '🌊',
    category: 'System Care',
    url: 'https://github.com/awesome-os/cap-t2-rivr',
    repoUrl: 'https://github.com/awesome-os/cap-t2-rivr',
    description: 'Fast, low-latency event stream and companion utility for responsive desktop workflows.',
  },
  {
    id: 'installer',
    name: 'Web Installer',
    icon: '💿',
    category: 'Get Started',
    url: 'https://awesome-os.github.io/installer/',
    repoUrl: 'https://github.com/awesome-os/installer',
    description: 'One-stop web installer to set up Awesome-OS on your device with clear, friendly steps.',
  },
  {
    id: 'infra',
    name: 'Org Graph & Identity',
    icon: '🕸️',
    category: 'Live Ecosystem & Tooling',
    url: 'https://awesome-os.github.io/infra/',
    repoUrl: 'https://github.com/awesome-os/infra',
    description: 'Explore the live Awesome-OS organization graph, repository relationships, and identity map.',
  },
  {
    id: 'capability-registry',
    name: 'Capability Registry',
    icon: '📇',
    category: 'Live Ecosystem & Tooling',
    url: 'https://awesome-os.github.io/capability-registry/',
    repoUrl: 'https://github.com/awesome-os/capability-registry',
    description: 'Browse the public catalog of Awesome-OS capabilities, versions, and compatibility metadata.',
  },
  {
    id: 'cap-uv-arena',
    name: 'UV Arena (WASI + C11)',
    icon: '🧪',
    category: 'Live Ecosystem & Tooling',
    url: 'https://github.com/awesome-os/cap-uv-arena',
    repoUrl: 'https://github.com/awesome-os/cap-uv-arena',
    description: 'Zero-dependency C11 and WASI arena allocator capability for fast, predictable memory lifetimes.',
  },
  {
    id: 'cap-b8g-wasi-web',
    name: 'B8G WASI Web Host',
    icon: '🧩',
    category: 'Live Ecosystem & Tooling',
    url: 'https://github.com/awesome-os/cap-b8g-wasi-web',
    repoUrl: 'https://github.com/awesome-os/cap-b8g-wasi-web',
    description: 'Lightweight browser host for running WASI web modules directly inside Awesome-OS.',
  },
] as const;

export const PROGRAM_GROUPS: readonly ProgramGroup[] = [
  {
    id: 'main',
    title: 'Main',
    icon: '🗂️',
    description: 'Core system utilities for files, settings, command execution, and system tools.',
    items: [
      {
        id: 'file-manager',
        label: 'File Manager',
        icon: '📁',
        kind: 'app',
        target: 'file-manager',
        description: 'Browse, create, rename, and safely delete files in the persistent virtual filesystem.',
      },
      {
        id: 'control-panel',
        label: 'Control Panel',
        icon: '🎛️',
        kind: 'app',
        target: 'control-panel',
        description: 'Switch shell modes (win311, classic95, modern-glass), themes, and font size.',
      },
      {
        id: 'terminal',
        label: 'Terminal',
        icon: '⬛',
        kind: 'app',
        target: 'terminal',
        description: 'Interactive command prompt wired to the shared virtual filesystem.',
      },
      {
        id: 'recycle-bin',
        label: 'Recycle Bin',
        icon: '🗑️',
        kind: 'app',
        target: 'recycle-bin',
        description: 'Recover safely deleted files or permanently empty the bin.',
      },
      {
        id: 'task-manager',
        label: 'Task Manager',
        icon: '📊',
        kind: 'app',
        target: 'task-manager',
        description: 'Monitor open windows, shell mode, file counts, and Awesome-OS core capabilities.',
      },
      {
        id: 'capability-store',
        label: 'App Store',
        icon: '🛍️',
        kind: 'app',
        target: 'capability-store',
        description: 'Friendly catalog browser linking to live Awesome-OS apps and web portals.',
      },
      {
        id: 'spotlight',
        label: 'Quick Launcher',
        icon: '🔍',
        kind: 'app',
        target: 'spotlight',
        description: 'Fuzzy-search apps, files, and everyday guides (Ctrl+K).',
      },
    ],
  },
  {
    id: 'accessories',
    title: 'Accessories',
    icon: '🧰',
    description: 'Everyday productivity accessories included in all shell modes.',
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
        description: 'Embedded quick-start guide, keyboard shortcuts, and Awesome-OS links.',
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
    description: 'Capability integrity, labeling, and post-quantum security tools.',
    items: [
      {
        id: 'file-integrity',
        label: 'Integrity Check',
        icon: '✅',
        kind: 'app',
        target: 'file-integrity',
        description: 'Private in-browser SHA-256 fingerprint checker for virtual or local files (never uploaded).',
      },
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
  {
    id: 'live-ecosystem',
    title: 'Live Ecosystem & Tooling',
    icon: '🌐',
    description: 'Live Awesome-OS web portals, registries, WASI runtimes, and interactive notebooks.',
    items: [
      {
        id: 'org-graph-identity',
        label: 'Org Graph & Identity',
        icon: '🕸️',
        kind: 'link',
        target: 'https://awesome-os.github.io/infra/',
        description: 'Explore the live Awesome-OS organization graph and identity map.',
      },
      {
        id: 'capability-registry-link',
        label: 'Capability Registry',
        icon: '📇',
        kind: 'link',
        target: 'https://awesome-os.github.io/capability-registry/',
        description: 'Browse the Awesome-OS Capability Registry portal.',
      },
      {
        id: 'cap-uv-arena-link',
        label: 'UV Arena (WASI + C11)',
        icon: '🧪',
        kind: 'link',
        target: 'https://github.com/awesome-os/cap-uv-arena',
        description: 'Open the UV Arena (WASI + C11) repository on GitHub.',
      },
      {
        id: 'cap-b8g-wasi-web-link',
        label: 'B8G WASI Web Host',
        icon: '🧩',
        kind: 'link',
        target: 'https://github.com/awesome-os/cap-b8g-wasi-web',
        description: 'Open the B8G WASI Web Host repository on GitHub.',
      },
      {
        id: 'stealify-notebooks-link',
        label: 'Stealify Notebooks',
        icon: '📓',
        kind: 'link',
        target: 'https://awesome-os.github.io/cap-notebook/',
        description: 'Open Stealify Notebooks and Awesome-OS Everyday Guides.',
      },
    ],
  },
] as const;

export type DesktopThemeId =
  | 'win311-classic'
  | 'sunrise-mist'
  | 'high-contrast'
  | 'aurora-glass'
  | 'midnight-ocean'
  | 'obsidian-mesh'
  | 'emerald-prism';

export interface DesktopTheme {
  readonly id: DesktopThemeId;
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
  {
    id: 'aurora-glass',
    name: 'Aurora Glass',
    description: 'Luminous violet-cyan frosted glass evoking northern lights over twilight.',
    desktopBg: 'radial-gradient(circle at 18% 20%, #4b2d83 0%, #1c3b6f 42%, #0c1f2e 78%, #070d18 100%)',
    chromeBg: 'rgba(24, 32, 58, 0.76)',
    surfaceBg: 'rgba(12, 18, 34, 0.88)',
    text: '#eef4ff',
    mutedText: '#a8bce0',
    titlebarActiveBg: 'linear-gradient(90deg, #5e43c9 0%, #1c8db8 100%)',
    titlebarActiveText: '#ffffff',
    titlebarInactiveBg: 'rgba(30, 38, 64, 0.82)',
    titlebarInactiveText: '#9eb0d0',
    borderLight: 'rgba(175, 224, 255, 0.3)',
    borderDark: 'rgba(10, 14, 28, 0.72)',
    borderShadow: 'rgba(0, 0, 0, 0.6)',
    accent: '#5ce1e6',
  },
  {
    id: 'midnight-ocean',
    name: 'Midnight Ocean',
    description: 'Deep sapphire ocean gradient with calm slate glass and sky-blue accents.',
    desktopBg: 'radial-gradient(circle at 75% 20%, #0f4c75 0%, #0a2540 50%, #040d1a 100%)',
    chromeBg: 'rgba(14, 32, 54, 0.82)',
    surfaceBg: 'rgba(8, 20, 36, 0.92)',
    text: '#e6f1ff',
    mutedText: '#8eb1d6',
    titlebarActiveBg: 'linear-gradient(90deg, #1b6ca8 0%, #0f4c75 100%)',
    titlebarActiveText: '#f0f8ff',
    titlebarInactiveBg: 'rgba(22, 42, 66, 0.84)',
    titlebarInactiveText: '#8ea8c6',
    borderLight: 'rgba(130, 195, 255, 0.25)',
    borderDark: 'rgba(4, 12, 24, 0.78)',
    borderShadow: 'rgba(0, 0, 0, 0.65)',
    accent: '#38bdf8',
  },
  {
    id: 'obsidian-mesh',
    name: 'Obsidian Mesh',
    description: 'Sleek charcoal-graphite glass with subtle silver highlights and crisp contrast.',
    desktopBg: 'radial-gradient(circle at 30% 80%, #2d2f36 0%, #17181c 45%, #090a0d 100%)',
    chromeBg: 'rgba(28, 30, 36, 0.84)',
    surfaceBg: 'rgba(16, 17, 21, 0.94)',
    text: '#f3f4f6',
    mutedText: '#a1a7b3',
    titlebarActiveBg: 'linear-gradient(90deg, #3b4252 0%, #242933 100%)',
    titlebarActiveText: '#ffffff',
    titlebarInactiveBg: 'rgba(34, 36, 42, 0.86)',
    titlebarInactiveText: '#9ca3af',
    borderLight: 'rgba(255, 255, 255, 0.2)',
    borderDark: 'rgba(8, 9, 12, 0.8)',
    borderShadow: 'rgba(0, 0, 0, 0.72)',
    accent: '#a78bfa',
  },
  {
    id: 'emerald-prism',
    name: 'Emerald Prism',
    description: 'Botanical deep emerald glass with luminous jade accents and soft refraction.',
    desktopBg: 'radial-gradient(circle at 22% 18%, #0f6b53 0%, #093a32 48%, #041715 100%)',
    chromeBg: 'rgba(12, 42, 36, 0.82)',
    surfaceBg: 'rgba(7, 24, 21, 0.92)',
    text: '#e6fff8',
    mutedText: '#93cbb9',
    titlebarActiveBg: 'linear-gradient(90deg, #0f8a68 0%, #0b5d47 100%)',
    titlebarActiveText: '#f2fffb',
    titlebarInactiveBg: 'rgba(18, 48, 42, 0.85)',
    titlebarInactiveText: '#8ab8a9',
    borderLight: 'rgba(140, 255, 215, 0.24)',
    borderDark: 'rgba(3, 16, 13, 0.76)',
    borderShadow: 'rgba(0, 0, 0, 0.65)',
    accent: '#34d399',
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
  const title = options.title ?? 'Awesome-OS Desktop — Windows 3.11 / 95 / Liquid Glass';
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
    storeCatalog: CAPABILITY_STORE_CATALOG,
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

    body {
      display: flex;
      flex-direction: column;
    }

    awesome-os-nav {
      flex: 0 0 auto;
    }

    /* Theme glass polish */
    body[data-theme="sunrise-mist"] .win-frame,
    body[data-theme="aurora-glass"] .win-frame,
    body[data-theme="midnight-ocean"] .win-frame,
    body[data-theme="obsidian-mesh"] .win-frame,
    body[data-theme="emerald-prism"] .win-frame {
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border-radius: 10px;
      box-shadow: 0 18px 42px rgba(0, 0, 0, 0.52);
    }

    body[data-theme="sunrise-mist"] .win-titlebar,
    body[data-theme="aurora-glass"] .win-titlebar,
    body[data-theme="midnight-ocean"] .win-titlebar,
    body[data-theme="obsidian-mesh"] .win-titlebar,
    body[data-theme="emerald-prism"] .win-titlebar {
      border-radius: 8px 8px 0 0;
    }

    body[data-theme="high-contrast"] .win-frame {
      border: 2px solid #ffffff !important;
      box-shadow: none !important;
    }

    #desktop {
      position: relative;
      width: 100%;
      flex: 1 1 auto;
      min-height: 0;
      background: var(--desktop-bg);
      overflow: hidden;
    }

    /* Mode visibility rules */
    #desktop-banner { display: flex; }
    #minimized-dock { display: flex; }
    #classic95-taskbar { display: none; }
    #start-menu { display: none; }
    #glass-topbar { display: none; }
    #glass-dock { display: none; }

    body[data-mode="classic95"] #desktop-banner { display: none; }
    body[data-mode="classic95"] #minimized-dock { display: none; }
    body[data-mode="classic95"] #classic95-taskbar { display: flex; }
    body[data-mode="classic95"] .win-frame.maximized {
      top: 0 !important;
      height: calc(100% - 40px) !important;
    }

    body[data-mode="modern-glass"] #desktop-banner { display: none; }
    body[data-mode="modern-glass"] #minimized-dock { display: none; }
    body[data-mode="modern-glass"] #glass-topbar { display: flex; }
    body[data-mode="modern-glass"] #glass-dock { display: flex; }
    body[data-mode="modern-glass"] .win-frame {
      border-radius: 14px;
      border: 1px solid rgba(255, 255, 255, 0.24);
      backdrop-filter: blur(22px) saturate(1.25);
      -webkit-backdrop-filter: blur(22px) saturate(1.25);
      box-shadow: 0 22px 54px rgba(0, 0, 0, 0.44), 0 0 0 1px rgba(255, 255, 255, 0.08) inset;
      transition: box-shadow 160ms ease, opacity 160ms ease;
    }
    body[data-mode="modern-glass"] .win-titlebar {
      padding: 7px 11px;
      border-radius: 13px 13px 0 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.14);
    }
    body[data-mode="modern-glass"] .win-btn {
      border-radius: 999px;
      width: 22px;
      height: 20px;
      border: 1px solid rgba(255, 255, 255, 0.22);
    }
    body[data-mode="modern-glass"] .win-body {
      border: none;
      margin: 0;
    }
    body[data-mode="modern-glass"] .win-statusbar {
      border-top: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 0 0 13px 13px;
    }
    body[data-mode="modern-glass"] .win-frame.maximized {
      top: 40px !important;
      height: calc(100% - 110px) !important;
      border-radius: 10px;
    }

    /* Standalone kiosk mode (?mode=kiosk&app=<id>) */
    body[data-kiosk="true"] #desktop-banner,
    body[data-kiosk="true"] #minimized-dock,
    body[data-kiosk="true"] #classic95-taskbar,
    body[data-kiosk="true"] #start-menu,
    body[data-kiosk="true"] #glass-topbar,
    body[data-kiosk="true"] #glass-dock,
    body[data-kiosk="true"] #desktop-icons {
      display: none !important;
    }
    body[data-kiosk="true"] .win-frame.active {
      top: 0 !important;
      left: 0 !important;
      width: 100vw !important;
      height: 100vh !important;
      border: 0 !important;
      border-radius: 0 !important;
      box-shadow: none !important;
    }
    body[data-kiosk="true"] .win-frame.active .win-titlebar {
      border-radius: 0 !important;
    }

    /* Win3.11 Top Mode Indicator Strip */
    #desktop-banner {
      position: absolute;
      top: 8px;
      right: 10px;
      z-index: 2;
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

    /* Classic 95 Taskbar & Start Menu */
    #classic95-taskbar {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 38px;
      padding: 3px 6px;
      gap: 6px;
      align-items: center;
      background: var(--chrome-bg);
      color: var(--text-color);
      border-top: 2px solid var(--border-light);
      box-shadow: 0 -1px 0 var(--border-dark);
      z-index: 2000;
    }

    #start-btn {
      height: 28px;
      padding: 0 10px;
      font-weight: 700;
      font-size: 12px;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      background: var(--chrome-bg);
      color: var(--text-color);
      border-top: 2px solid var(--border-light);
      border-left: 2px solid var(--border-light);
      border-right: 2px solid var(--border-shadow);
      border-bottom: 2px solid var(--border-shadow);
      cursor: pointer;
      flex-shrink: 0;
    }

    #start-btn.open, #start-btn:active {
      border-top: 2px solid var(--border-shadow);
      border-left: 2px solid var(--border-shadow);
      border-right: 2px solid var(--border-light);
      border-bottom: 2px solid var(--border-light);
    }

    #taskbar-windows {
      display: flex;
      align-items: center;
      gap: 4px;
      flex: 1;
      overflow-x: auto;
      overflow-y: hidden;
      min-width: 0;
    }

    .taskbar-win-btn {
      height: 26px;
      max-width: 170px;
      min-width: 78px;
      padding: 0 8px;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 11px;
      background: var(--chrome-bg);
      color: var(--text-color);
      border-top: 2px solid var(--border-light);
      border-left: 2px solid var(--border-light);
      border-right: 2px solid var(--border-shadow);
      border-bottom: 2px solid var(--border-shadow);
      cursor: pointer;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .taskbar-win-btn.active {
      font-weight: 700;
      border-top: 2px solid var(--border-shadow);
      border-left: 2px solid var(--border-shadow);
      border-right: 2px solid var(--border-light);
      border-bottom: 2px solid var(--border-light);
      filter: brightness(0.95);
    }

    #taskbar-tray {
      height: 26px;
      padding: 0 8px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      font-family: var(--mono-font);
      border-top: 1px solid var(--border-dark);
      border-left: 1px solid var(--border-dark);
      border-right: 1px solid var(--border-light);
      border-bottom: 1px solid var(--border-light);
      flex-shrink: 0;
    }

    #start-menu {
      position: absolute;
      left: 4px;
      bottom: 40px;
      width: 280px;
      max-height: calc(100% - 56px);
      overflow-y: auto;
      background: var(--chrome-bg);
      color: var(--text-color);
      border-top: 2px solid var(--border-light);
      border-left: 2px solid var(--border-light);
      border-right: 2px solid var(--border-shadow);
      border-bottom: 2px solid var(--border-shadow);
      box-shadow: 4px 4px 0 rgba(0, 0, 0, 0.38);
      z-index: 2100;
      flex-direction: row;
    }

    #start-menu.open { display: flex; }

    .start-menu-rail {
      width: 26px;
      background: var(--title-active-bg);
      color: var(--title-active-fg);
      writing-mode: vertical-rl;
      transform: rotate(180deg);
      font-weight: 800;
      font-size: 13px;
      letter-spacing: 0.08em;
      padding: 10px 3px;
      display: flex;
      align-items: center;
      flex-shrink: 0;
    }

    .start-menu-content {
      flex: 1;
      padding: 4px;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .start-menu-cat {
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--muted-color);
      padding: 5px 8px 2px;
      border-top: 1px solid var(--border-dark);
      margin-top: 3px;
    }
    .start-menu-cat:first-child { border-top: none; margin-top: 0; }

    .start-menu-item {
      width: 100%;
      border: none;
      background: transparent;
      color: var(--text-color);
      padding: 5px 8px;
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      text-align: left;
      cursor: pointer;
    }
    .start-menu-item:hover {
      background: var(--title-active-bg);
      color: var(--title-active-fg);
    }

    /* Modern Glass Topbar & Floating Dock */
    #glass-topbar {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 36px;
      padding: 0 12px;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      background: rgba(18, 22, 34, 0.56);
      color: #f4f7ff;
      backdrop-filter: blur(20px) saturate(1.3);
      -webkit-backdrop-filter: blur(20px) saturate(1.3);
      border-bottom: 1px solid rgba(255, 255, 255, 0.14);
      z-index: 2000;
      font-size: 12px;
    }

    .glass-left, .glass-center, .glass-right {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .glass-pill {
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(255, 255, 255, 0.08);
      color: #f4f7ff;
      border-radius: 999px;
      padding: 3px 9px;
      font-size: 11px;
      cursor: pointer;
      font-family: inherit;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .glass-pill:hover { background: rgba(255, 255, 255, 0.18); }
    .glass-pill.active {
      background: var(--accent);
      color: #0b1020;
      font-weight: 700;
      border-color: transparent;
    }

    .ws-btn {
      width: 24px;
      height: 22px;
      padding: 0;
      justify-content: center;
    }

    #glass-dock {
      position: absolute;
      bottom: 10px;
      left: 50%;
      transform: translateX(-50%);
      padding: 6px 10px;
      gap: 6px;
      align-items: center;
      border-radius: 18px;
      background: rgba(18, 22, 34, 0.56);
      backdrop-filter: blur(24px) saturate(1.35);
      -webkit-backdrop-filter: blur(24px) saturate(1.35);
      border: 1px solid rgba(255, 255, 255, 0.2);
      box-shadow: 0 12px 34px rgba(0, 0, 0, 0.45);
      z-index: 2000;
      max-width: calc(100% - 20px);
      overflow-x: auto;
    }

    .dock-item {
      position: relative;
      width: 42px;
      height: 42px;
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(255, 255, 255, 0.1);
      color: #ffffff;
      font-size: 20px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: transform 120ms ease, background 120ms ease;
      flex-shrink: 0;
    }
    .dock-item:hover {
      transform: translateY(-4px) scale(1.06);
      background: rgba(255, 255, 255, 0.22);
    }
    .dock-item.running::after {
      content: '';
      position: absolute;
      bottom: 2px;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--accent);
    }

    /* Notification Toasts */
    #toast-container {
      position: absolute;
      top: 46px;
      right: 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      z-index: 3500;
      pointer-events: none;
    }

    .toast {
      pointer-events: auto;
      min-width: 240px;
      max-width: 320px;
      padding: 9px 12px;
      border-radius: 12px;
      background: rgba(20, 24, 36, 0.88);
      color: #f4f7ff;
      border: 1px solid rgba(255, 255, 255, 0.22);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.4);
      font-size: 12px;
      line-height: 1.35;
    }
    .toast strong { display: block; margin-bottom: 2px; }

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

    .win-frame.minimized,
    .win-frame.ws-hidden {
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

    .win-toolbar button, .ui-btn {
      font-family: inherit;
      font-size: 12px;
      padding: 3px 8px;
      background: var(--chrome-bg);
      color: var(--text-color);
      border-top: 2px solid var(--border-light);
      border-left: 2px solid var(--border-light);
      border-right: 2px solid var(--border-shadow);
      border-bottom: 2px solid var(--border-shadow);
      cursor: pointer;
    }

    .win-toolbar button:active, .ui-btn:active {
      border-top: 2px solid var(--border-shadow);
      border-left: 2px solid var(--border-shadow);
      border-right: 2px solid var(--border-light);
      border-bottom: 2px solid var(--border-light);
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

    /* Win3.11 Minimized Dock */
    #minimized-dock {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      min-height: 52px;
      align-items: center;
      gap: 8px;
      padding: 5px 10px;
      z-index: 1000;
      pointer-events: none;
    }

    .min-icon {
      pointer-events: auto;
      width: 120px;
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
      grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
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

    /* Shared Toolbars & Tables */
    .fm-wrap, .notepad-wrap, .term-wrap {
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

    .fm-table tbody tr { cursor: pointer; }

    /* Notepad */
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

    /* Control Panel & Cards */
    .cp-wrap, .app-pad {
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 12px;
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

    .cp-theme-grid, .store-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(155px, 1fr));
      gap: 8px;
    }

    .cp-card, .store-card {
      padding: 8px;
      border: 2px solid var(--border-dark);
      background: var(--surface-bg);
      color: var(--text-color);
      cursor: pointer;
      text-align: left;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .cp-card.active {
      border-color: var(--accent);
      box-shadow: 0 0 0 2px var(--accent) inset;
    }

    .cp-swatch {
      height: 20px;
      border: 1px solid rgba(0, 0, 0, 0.45);
      margin-bottom: 3px;
    }

    .stat-row {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(125px, 1fr));
      gap: 8px;
    }

    .stat-card {
      padding: 8px 10px;
      border: 1px solid var(--border-dark);
      background: var(--surface-bg);
      color: var(--text-color);
    }
    .stat-card .stat-val {
      font-size: 18px;
      font-weight: 700;
      color: var(--accent);
    }
    .stat-card .stat-lbl {
      font-size: 11px;
      color: var(--muted-color);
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

    /* Help & Links */
    .help-wrap {
      padding: 12px 16px;
      line-height: 1.5;
    }
    .help-wrap h2, .help-wrap h3 { margin: 10px 0 6px; }
    .help-wrap a { color: var(--accent); font-weight: 600; }

    /* Integrity Checker */
    .drop-zone {
      border: 2px dashed var(--border-dark);
      padding: 16px;
      text-align: center;
      background: var(--surface-bg);
      color: var(--text-color);
      cursor: pointer;
    }
    .drop-zone.dragover {
      border-color: var(--accent);
      background: rgba(128, 128, 255, 0.1);
    }
    .hash-out {
      font-family: var(--mono-font);
      font-size: 11px;
      word-break: break-all;
      padding: 8px;
      border: 1px solid var(--border-dark);
      background: var(--surface-bg);
      color: var(--text-color);
      user-select: text;
    }

    /* Spotlight Overlay */
    #spotlight-overlay {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      z-index: 4000;
      align-items: flex-start;
      justify-content: center;
      padding-top: 12vh;
    }
    #spotlight-overlay.open { display: flex; }

    #spotlight-box {
      width: min(560px, 92vw);
      background: var(--chrome-bg);
      color: var(--text-color);
      border: 2px solid var(--border-light);
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
      border-radius: 10px;
      overflow: hidden;
    }

    #spotlight-input {
      width: 100%;
      border: none;
      outline: none;
      padding: 12px 14px;
      font-size: 15px;
      font-family: inherit;
      background: var(--surface-bg);
      color: var(--text-color);
      border-bottom: 1px solid var(--border-dark);
    }

    #spotlight-results {
      max-height: 320px;
      overflow-y: auto;
      padding: 4px;
    }

    .spot-item {
      width: 100%;
      border: none;
      background: transparent;
      color: var(--text-color);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 7px 10px;
      text-align: left;
      cursor: pointer;
      border-radius: 6px;
      font-size: 13px;
    }
    .spot-item.selected, .spot-item:hover {
      background: var(--title-active-bg);
      color: var(--title-active-fg);
    }
    .spot-kind {
      font-size: 10px;
      opacity: 0.8;
      text-transform: uppercase;
      font-family: var(--mono-font);
    }

    .input-inline {
      font-family: inherit;
      font-size: 12px;
      padding: 4px 6px;
      background: var(--surface-bg);
      color: var(--text-color);
      border: 1px solid var(--border-dark);
    }
  </style>
</head>
<body data-theme="${initialThemeId}" data-mode="${initialMode}">
  <awesome-os-nav active="try" src="https://awesome-os.github.io/nav.json"></awesome-os-nav>
  <div id="desktop" aria-label="Awesome-OS Desktop Shell">
    <!-- Win3.11 Banner -->
    <div id="desktop-banner">
      <span>Awesome-OS Desktop</span>
      <span id="mode-badge" class="badge">${initialMode}</span>
      <button type="button" id="banner-search-btn" class="ui-btn" style="padding:1px 6px;font-size:11px;" title="Quick Launcher (Ctrl+K)">🔍</button>
      <a href="${safeRepoUrl}" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;">GitHub</a>
    </div>

    <!-- Modern Glass Topbar -->
    <header id="glass-topbar" aria-label="Liquid Glass Topbar">
      <div class="glass-left">
        <span style="font-weight:700;padding-right:4px;">✦ Awesome-OS</span>
        <div id="ws-switcher" style="display:flex;gap:3px;"></div>
      </div>
      <div class="glass-center">
        <span id="glass-active-title" style="font-weight:600;opacity:0.92;">Program Manager</span>
      </div>
      <div class="glass-right">
        <button type="button" id="glass-spotlight-btn" class="glass-pill" title="Quick Launcher (Ctrl+K)">🔍 Search</button>
        <button type="button" id="glass-theme-btn" class="glass-pill" title="Cycle Theme">🎨 Theme</button>
        <span id="glass-clock" class="glass-pill" style="cursor:default;font-family:var(--mono-font);">00:00</span>
      </div>
    </header>

    <!-- Windows Layer -->
    <div id="windows-layer"></div>

    <!-- Toast Notifications -->
    <div id="toast-container" aria-live="polite"></div>

    <!-- Win3.11 Minimized Dock -->
    <div id="minimized-dock" aria-label="Minimized Windows"></div>

    <!-- Classic 95 Start Menu & Taskbar -->
    <div id="start-menu" role="menu" aria-label="Start Menu">
      <div class="start-menu-rail">Awesome-OS 95</div>
      <div class="start-menu-content" id="start-menu-content"></div>
    </div>
    <footer id="classic95-taskbar" aria-label="Taskbar">
      <button type="button" id="start-btn" aria-expanded="false"><span>🪟</span><span>Start</span></button>
      <div id="taskbar-windows"></div>
      <div id="taskbar-tray">
        <button type="button" id="tray-search-btn" style="background:none;border:none;color:inherit;cursor:pointer;padding:0;" title="Quick Launcher (Ctrl+K)">🔍</button>
        <span id="tray-clock">00:00</span>
      </div>
    </footer>

    <!-- Modern Glass Floating Dock -->
    <nav id="glass-dock" aria-label="Floating Dock"></nav>

    <!-- Spotlight / Quick Launcher Overlay -->
    <div id="spotlight-overlay" role="dialog" aria-modal="true" aria-label="Quick Launcher">
      <div id="spotlight-box">
        <input id="spotlight-input" type="text" placeholder="Search apps, files, and everyday guides... (Enter to open, Esc to close)" autocomplete="off" />
        <div id="spotlight-results"></div>
      </div>
    </div>
  </div>

  <script>
    (() => {
      const CONFIG = ${embeddedConfig};
      const VFS_STORAGE_KEY = 'awesome-os.cap-desktop.vfs.v1';
      const TRASH_STORAGE_KEY = 'awesome-os.cap-desktop.trash.v1';
      const PREFS_STORAGE_KEY = 'awesome-os.cap-desktop.prefs.v1';

      const SEED_VFS = {
        'README.txt': [
          'Awesome-OS Desktop Shell (win311 / classic95 / modern-glass)',
          '============================================================',
          '',
          'Welcome to Awesome-OS cap-desktop!',
          'This single-file desktop runs 100% locally in your browser.',
          '',
          'Switch shell modes anytime in Control Panel or via ?mode=win311|classic95|modern-glass',
          '',
          'Try these apps:',
          '- Program Manager: launch apps from Main, Accessories, Everyday Guides, Forensic & Security',
          '- File Manager: create, rename, safely delete (to Recycle Bin), or open files in Notepad',
          '- Recycle Bin: restore deleted files or empty the bin',
          '- Task Manager: inspect open windows, shell mode, and Awesome-OS capabilities',
          '- App Store: friendly catalog browser linking to live Awesome-OS portals',
          '- Quick Launcher (Ctrl+K): fuzzy-search apps, files, and guides',
          '- Integrity Check: private in-browser SHA-256 file fingerprint checker',
          '- Terminal: type "help" to explore ls, cat, mkdir, write, rm, date, version, whoami',
          '',
          'Everyday Guides: ' + CONFIG.links.notebookUrl,
          'Installer:       ' + CONFIG.links.installerUrl,
        ].join('\\n'),
        'welcome.md': [
          '# Welcome to Awesome-OS',
          '',
          'Experience the full shell mode ladder: Windows 3.11 -> Classic 95 -> Modern Liquid Glass.',
          '',
          '## Quick Keyboard Shortcuts',
          '- Ctrl+K:  Open Spotlight / Quick Launcher',
          '- Alt+Tab: Cycle active window',
          '- Alt+F4:  Close active window',
        ].join('\\n'),
        'notes/': null,
        'notes/ideas.txt': [
          'Ideas for Awesome-OS:',
          '1. Try switching modes via ?mode=classic95 or ?mode=modern-glass.',
          '2. Press Ctrl+K to jump straight to any app or file.',
          '3. Try Integrity Check to verify a SHA-256 fingerprint locally.',
        ].join('\\n'),
      };

      function loadJsonStorage(key, fallback) {
        try {
          const raw = localStorage.getItem(key);
          if (raw) return JSON.parse(raw);
        } catch {}
        return fallback;
      }

      let vfs = loadJsonStorage(VFS_STORAGE_KEY, null);
      if (!vfs || typeof vfs !== 'object') vfs = { ...SEED_VFS };

      let trash = loadJsonStorage(TRASH_STORAGE_KEY, []);
      if (!Array.isArray(trash)) trash = [];

      function saveVfs() {
        try { localStorage.setItem(VFS_STORAGE_KEY, JSON.stringify(vfs)); } catch {}
      }
      function saveTrash() {
        try { localStorage.setItem(TRASH_STORAGE_KEY, JSON.stringify(trash)); } catch {}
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

      function moveToTrash(path) {
        if (vfs[path] === undefined) return false;
        trash.unshift({
          path,
          content: vfs[path],
          isDir: isDirPath(path),
          deletedAt: new Date().toISOString(),
        });
        delete vfs[path];
        saveTrash();
        notifyVfsChanged();
        notifyTrashChanged();
        showToast('Moved to Recycle Bin', path);
        return true;
      }

      function getUrlModeOverride() {
        try {
          const params = new URLSearchParams(window.location.search);
          const m = params.get('mode');
          if (m && CONFIG.shellModes.includes(m)) return m;
        } catch {}
        return null;
      }

      function getKioskConfig() {
        try {
          const params = new URLSearchParams(window.location.search);
          if (params.get('mode') === 'kiosk') {
            const app = (params.get('app') || 'notepad').trim().toLowerCase();
            return { enabled: true, app: app || 'notepad' };
          }
        } catch {}
        return { enabled: false, app: 'notepad' };
      }

      function loadPrefs() {
        const defaults = {
          themeId: CONFIG.initialThemeId,
          mode: CONFIG.initialMode,
          fontSize: 13,
        };
        const p = loadJsonStorage(PREFS_STORAGE_KEY, {}) || {};
        const urlMode = getUrlModeOverride();
        return {
          themeId: CONFIG.themes.some((t) => t.id === p.themeId) ? p.themeId : defaults.themeId,
          mode: urlMode || (CONFIG.shellModes.includes(p.mode) ? p.mode : defaults.mode),
          fontSize: Number(p.fontSize) >= 11 && Number(p.fontSize) <= 18 ? Number(p.fontSize) : defaults.fontSize,
        };
      }

      let prefs = loadPrefs();
      function savePrefs() {
        try { localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs)); } catch {}
      }

      let activeWorkspace = 1;
      const toastContainer = document.getElementById('toast-container');

      function showToast(title, message) {
        if (!toastContainer) return;
        const el = document.createElement('div');
        el.className = 'toast';
        el.innerHTML = '<strong>' + escapeText(title) + '</strong><span>' + escapeText(message) + '</span>';
        toastContainer.appendChild(el);
        window.setTimeout(() => {
          el.style.opacity = '0';
          el.style.transition = 'opacity 220ms ease';
          window.setTimeout(() => el.remove(), 240);
        }, 3200);
      }

      function setShellMode(nextMode, announce) {
        if (!CONFIG.shellModes.includes(nextMode)) return;
        prefs.mode = nextMode;
        savePrefs();
        try {
          const url = new URL(window.location.href);
          url.searchParams.set('mode', nextMode);
          window.history.replaceState(null, '', url.toString());
        } catch {}
        closeStartMenu();
        applyPrefs();
        syncWindowVisibility();
        renderShellBars();
        if (announce) showToast('Shell Mode Changed', 'Switched to ' + nextMode);
      }

      function setTheme(themeId, announce) {
        if (!CONFIG.themes.some((t) => t.id === themeId)) return;
        prefs.themeId = themeId;
        savePrefs();
        applyPrefs();
        if (announce) {
          const t = CONFIG.themes.find((x) => x.id === themeId);
          showToast('Theme Applied', t ? t.name : themeId);
        }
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
      const taskbarWindows = document.getElementById('taskbar-windows');
      const glassDock = document.getElementById('glass-dock');
      const glassActiveTitle = document.getElementById('glass-active-title');
      const wsSwitcher = document.getElementById('ws-switcher');
      const startBtn = document.getElementById('start-btn');
      const startMenu = document.getElementById('start-menu');
      const startMenuContent = document.getElementById('start-menu-content');

      let zCounter = 10;
      const windows = new Map();
      let activeWindowId = null;

      const winListeners = new Set();
      function notifyWindowsChanged() {
        renderShellBars();
        for (const fn of winListeners) fn();
      }

      function syncWindowVisibility() {
        for (const win of windows.values()) {
          const hideForWs = prefs.mode === 'modern-glass' && win.workspace !== activeWorkspace;
          win.el.classList.toggle('ws-hidden', hideForWs);
          win.el.classList.toggle('minimized', win.minimized);
        }
      }

      function focusWindow(id) {
        const win = windows.get(id);
        if (!win) return;
        if (prefs.mode === 'modern-glass' && win.workspace !== activeWorkspace) {
          activeWorkspace = win.workspace;
          syncWindowVisibility();
        }
        if (win.minimized) {
          win.minimized = false;
          win.el.classList.remove('minimized');
        }
        activeWindowId = id;
        zCounter += 1;
        win.el.style.zIndex = String(zCounter);
        for (const [wid, w] of windows) {
          w.el.classList.toggle('active', wid === id);
        }
        if (glassActiveTitle) glassActiveTitle.textContent = win.title;
        notifyWindowsChanged();
      }

      function minimizeWindow(id) {
        const win = windows.get(id);
        if (!win) return;
        win.minimized = true;
        win.el.classList.add('minimized');
        win.el.classList.remove('active');
        if (activeWindowId === id) {
          activeWindowId = null;
          const next = [...windows.values()]
            .filter((w) => !w.minimized && (prefs.mode !== 'modern-glass' || w.workspace === activeWorkspace))
            .sort((a, b) => Number(b.el.style.zIndex) - Number(a.el.style.zIndex))[0];
          if (next) focusWindow(next.id);
          else if (glassActiveTitle) glassActiveTitle.textContent = 'Desktop';
        }
        notifyWindowsChanged();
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
          const next = [...windows.values()]
            .filter((w) => !w.minimized && (prefs.mode !== 'modern-glass' || w.workspace === activeWorkspace))
            .sort((a, b) => Number(b.el.style.zIndex) - Number(a.el.style.zIndex))[0];
          if (next) focusWindow(next.id);
          else if (glassActiveTitle) glassActiveTitle.textContent = 'Desktop';
        }
        notifyWindowsChanged();
      }

      const DOCK_PINS = [
        { id: 'program-manager', icon: '🖥️', label: 'Program Manager', open: () => openProgramManager() },
        { id: 'file-manager', icon: '📁', label: 'File Manager', open: () => openFileManager() },
        { id: 'notepad', icon: '📝', label: 'Notepad', open: () => openNotepad() },
        { id: 'terminal', icon: '⬛', label: 'Terminal', open: () => openTerminal() },
        { id: 'capability-store', icon: '🛍️', label: 'App Store', open: () => openCapabilityStore() },
        { id: 'file-integrity', icon: '✅', label: 'Integrity Check', open: () => openFileIntegrity() },
        { id: 'task-manager', icon: '📊', label: 'Task Manager', open: () => openTaskManager() },
        { id: 'control-panel', icon: '🎛️', label: 'Settings', open: () => openControlPanel() },
        { id: 'recycle-bin', icon: '🗑️', label: 'Recycle Bin', open: () => openRecycleBin() },
      ];

      function renderShellBars() {
        // Win3.11 minimized icons
        if (minimizedDock) {
          minimizedDock.innerHTML = '';
          for (const win of windows.values()) {
            if (!win.minimized) continue;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'min-icon';
            btn.title = 'Restore ' + win.title;
            btn.innerHTML = '<span>' + win.icon + '</span><span>' + escapeText(win.title) + '</span>';
            btn.onclick = () => focusWindow(win.id);
            minimizedDock.appendChild(btn);
          }
        }

        // Classic 95 taskbar window buttons
        if (taskbarWindows) {
          taskbarWindows.innerHTML = '';
          for (const win of windows.values()) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'taskbar-win-btn' + (win.id === activeWindowId && !win.minimized ? ' active' : '');
            btn.title = win.title;
            btn.innerHTML = '<span>' + win.icon + '</span><span>' + escapeText(win.title) + '</span>';
            btn.onclick = () => {
              if (win.id === activeWindowId && !win.minimized) minimizeWindow(win.id);
              else focusWindow(win.id);
            };
            taskbarWindows.appendChild(btn);
          }
        }

        // Modern Glass workspace pills
        if (wsSwitcher) {
          wsSwitcher.innerHTML = '';
          for (let i = 1; i <= 5; i += 1) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'glass-pill ws-btn' + (activeWorkspace === i ? ' active' : '');
            btn.textContent = String(i);
            btn.title = 'Workspace ' + i;
            btn.onclick = () => {
              activeWorkspace = i;
              syncWindowVisibility();
              renderShellBars();
              const active = [...windows.values()].find((w) => w.workspace === i && !w.minimized);
              if (glassActiveTitle) glassActiveTitle.textContent = active ? active.title : 'Workspace ' + i;
            };
            wsSwitcher.appendChild(btn);
          }
        }

        // Modern Glass dock
        if (glassDock) {
          glassDock.innerHTML = '';
          for (const pin of DOCK_PINS) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'dock-item' + (windows.has(pin.id) ? ' running' : '');
            btn.title = pin.label;
            btn.textContent = pin.icon;
            btn.onclick = () => {
              if (windows.has(pin.id)) focusWindow(pin.id);
              else pin.open();
            };
            glassDock.appendChild(btn);
          }
        }
      }

      function buildStartMenu() {
        if (!startMenuContent) return;
        startMenuContent.innerHTML = '';
        const categories = [
          {
            label: 'Programs',
            items: [
              { icon: '🖥️', label: 'Program Manager', run: () => openProgramManager() },
              { icon: '📁', label: 'File Manager', run: () => openFileManager() },
              { icon: '⬛', label: 'Terminal', run: () => openTerminal() },
              { icon: '🛍️', label: 'App Store', run: () => openCapabilityStore() },
              { icon: '🔍', label: 'Quick Launcher (Ctrl+K)', run: () => openSpotlight() },
            ],
          },
          {
            label: 'Accessories',
            items: [
              { icon: '📝', label: 'Notepad', run: () => openNotepad() },
              { icon: '🧮', label: 'Calculator', run: () => openCalculator() },
              { icon: '🕒', label: 'Clock', run: () => openClock() },
            ],
          },
          {
            label: 'Everyday Guides',
            items: [
              { icon: '❓', label: 'Help / Guides', run: () => openHelp() },
              { icon: '📓', label: 'Stealify Notebooks', run: () => openPortalWindow({ title: 'Stealify Notebooks', icon: '📓', url: CONFIG.links.notebookUrl, description: 'Interactive guides and readable notebooks for Awesome-OS.' }) },
              { icon: '💿', label: 'Installer Portal', run: () => openPortalWindow({ title: 'Web Installer', icon: '💿', url: CONFIG.links.installerUrl, description: 'One-stop web installer to set up Awesome-OS on your device.' }) },
            ],
          },
          {
            label: 'Live Ecosystem & Tooling',
            items: [
              { icon: '🕸️', label: 'Org Graph & Identity', run: () => openPortalWindow({ title: 'Org Graph & Identity', icon: '🕸️', url: 'https://awesome-os.github.io/infra/', description: 'Live Awesome-OS organization graph and identity map.' }) },
              { icon: '📇', label: 'Capability Registry', run: () => openPortalWindow({ title: 'Capability Registry', icon: '📇', url: 'https://awesome-os.github.io/capability-registry/', description: 'Browse the public catalog of Awesome-OS capabilities.' }) },
              { icon: '🧪', label: 'UV Arena (WASI + C11)', run: () => openPortalWindow({ title: 'UV Arena (WASI + C11)', icon: '🧪', url: 'https://github.com/awesome-os/cap-uv-arena', description: 'Zero-dependency C11 and WASI arena allocator capability.' }) },
              { icon: '🧩', label: 'B8G WASI Web Host', run: () => openPortalWindow({ title: 'B8G WASI Web Host', icon: '🧩', url: 'https://github.com/awesome-os/cap-b8g-wasi-web', description: 'Lightweight browser host for WASI web modules.' }) },
            ],
          },
          {
            label: 'System',
            items: [
              { icon: '🎛️', label: 'Control Panel', run: () => openControlPanel() },
              { icon: '📊', label: 'Task Manager', run: () => openTaskManager() },
              { icon: '✅', label: 'File Integrity Check', run: () => openFileIntegrity() },
              { icon: '🗑️', label: 'Recycle Bin', run: () => openRecycleBin() },
            ],
          },
          {
            label: 'Switch Shell Mode',
            items: CONFIG.shellModes.map((m) => ({
              icon: prefs.mode === m ? '●' : '○',
              label: m,
              run: () => setShellMode(m, true),
            })),
          },
        ];

        for (const cat of categories) {
          const hd = document.createElement('div');
          hd.className = 'start-menu-cat';
          hd.textContent = cat.label;
          startMenuContent.appendChild(hd);
          for (const it of cat.items) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'start-menu-item';
            btn.innerHTML = '<span>' + it.icon + '</span><span>' + escapeText(it.label) + '</span>';
            btn.onclick = () => {
              closeStartMenu();
              it.run();
            };
            startMenuContent.appendChild(btn);
          }
        }
      }

      function closeStartMenu() {
        if (startMenu) startMenu.classList.remove('open');
        if (startBtn) {
          startBtn.classList.remove('open');
          startBtn.setAttribute('aria-expanded', 'false');
        }
      }

      if (startBtn) {
        startBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const willOpen = !startMenu.classList.contains('open');
          if (willOpen) {
            buildStartMenu();
            startMenu.classList.add('open');
            startBtn.classList.add('open');
            startBtn.setAttribute('aria-expanded', 'true');
          } else {
            closeStartMenu();
          }
        });
      }
      document.addEventListener('click', (e) => {
        if (startMenu && startMenu.classList.contains('open') && !e.target.closest('#start-menu') && !e.target.closest('#start-btn')) {
          closeStartMenu();
        }
      });

      function updateClocks() {
        const now = new Date();
        const txt = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
        const trayClock = document.getElementById('tray-clock');
        const glassClock = document.getElementById('glass-clock');
        if (trayClock) trayClock.textContent = txt;
        if (glassClock) glassClock.textContent = txt;
      }
      updateClocks();
      window.setInterval(updateClocks, 15000);

      const glassThemeBtn = document.getElementById('glass-theme-btn');
      if (glassThemeBtn) {
        glassThemeBtn.addEventListener('click', () => {
          const idx = CONFIG.themes.findIndex((t) => t.id === prefs.themeId);
          const next = CONFIG.themes[(idx + 1) % CONFIG.themes.length];
          setTheme(next.id, true);
        });
      }

      const bannerSearchBtn = document.getElementById('banner-search-btn');
      const traySearchBtn = document.getElementById('tray-search-btn');
      const glassSpotlightBtn = document.getElementById('glass-spotlight-btn');
      if (bannerSearchBtn) bannerSearchBtn.addEventListener('click', () => openSpotlight());
      if (traySearchBtn) traySearchBtn.addEventListener('click', () => openSpotlight());
      if (glassSpotlightBtn) glassSpotlightBtn.addEventListener('click', () => openSpotlight());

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
        el.style.top = (prefs.mode === 'modern-glass' ? Math.max(46, opts.top ?? 48) : (opts.top ?? 38)) + 'px';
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
        el.appendChild(body);
        el.appendChild(statusbar);
        el.appendChild(resizeHandle);
        windowsLayer.appendChild(el);

        const win = {
          id: opts.id,
          title: opts.title,
          icon: opts.icon,
          workspace: activeWorkspace,
          el,
          body,
          statusbar,
          titleTextEl: titlebar.querySelector('.win-title-text'),
          maxBtn: titlebar.querySelector('.win-max'),
          minimized: false,
          maximized: false,
          onClose: opts.onClose || null,
          setStatus(text) { statusbar.textContent = text; },
          setTitle(nextTitle) {
            win.title = nextTitle;
            win.titleTextEl.textContent = nextTitle;
            notifyWindowsChanged();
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

        titlebar.addEventListener('mousedown', (e) => {
          if (e.target.closest('.win-controls') || win.maximized) return;
          focusWindow(win.id);
          const startX = e.clientX;
          const startY = e.clientY;
          const origLeft = el.offsetLeft;
          const origTop = el.offsetTop;

          const onMove = (ev) => {
            const minTop = prefs.mode === 'modern-glass' ? 36 : 0;
            const nextLeft = Math.max(-el.offsetWidth + 80, origLeft + ev.clientX - startX);
            const nextTop = Math.max(minTop, Math.min(window.innerHeight - 60, origTop + ev.clientY - startY));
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

      // Keyboard shortcuts: Ctrl+K Spotlight, Alt+Tab cycle, Alt+F4 close, Escape closes overlays
      window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          openSpotlight();
        } else if (e.key === 'Escape') {
          closeSpotlight();
          closeStartMenu();
        } else if (e.altKey && e.key === 'Tab') {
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

      const vfsListeners = new Set();
      const trashListeners = new Set();
      function notifyVfsChanged() {
        saveVfs();
        for (const fn of vfsListeners) fn();
      }
      function notifyTrashChanged() {
        saveTrash();
        for (const fn of trashListeners) fn();
      }

      // App: Spotlight / Quick Launcher
      const spotlightOverlay = document.getElementById('spotlight-overlay');
      const spotlightInput = document.getElementById('spotlight-input');
      const spotlightResults = document.getElementById('spotlight-results');
      let spotItems = [];
      let spotIdx = 0;

      function buildSpotlightCorpus() {
        const list = [];
        for (const g of CONFIG.programGroups) {
          for (const it of g.items) {
            list.push({
              icon: it.icon,
              title: it.label,
              sub: it.description,
              kind: it.kind === 'link' ? 'Guide' : 'App',
              run: () => launchProgramItem(it),
            });
          }
        }
        for (const f of listVfsEntries()) {
          if (!isDirPath(f)) {
            list.push({
              icon: '📄',
              title: f,
              sub: 'Open in Notepad',
              kind: 'File',
              run: () => openNotepad(f),
            });
          }
        }
        for (const s of CONFIG.storeCatalog) {
          list.push({
            icon: s.icon,
            title: s.name,
            sub: s.description,
            kind: 'Portal',
            run: () => openPortalWindow({ title: s.name, icon: s.icon, url: s.url, description: s.description }),
          });
        }
        return list;
      }

      function renderSpotlight() {
        const q = (spotlightInput.value || '').trim().toLowerCase();
        const corpus = buildSpotlightCorpus();
        spotItems = !q
          ? corpus.slice(0, 12)
          : corpus.filter((x) => (x.title + ' ' + x.sub + ' ' + x.kind).toLowerCase().includes(q)).slice(0, 16);
        if (spotIdx >= spotItems.length) spotIdx = 0;
        spotlightResults.innerHTML = '';
        if (spotItems.length === 0) {
          spotlightResults.innerHTML = '<div style="padding:12px;opacity:0.7;">No matches found.</div>';
          return;
        }
        spotItems.forEach((it, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'spot-item' + (idx === spotIdx ? ' selected' : '');
          btn.innerHTML =
            '<span>' + it.icon + ' <strong>' + escapeText(it.title) + '</strong></span>' +
            '<span class="spot-kind">' + escapeText(it.kind) + '</span>';
          btn.onclick = () => {
            closeSpotlight();
            it.run();
          };
          spotlightResults.appendChild(btn);
        });
      }

      function openSpotlight() {
        if (!spotlightOverlay) return;
        spotlightOverlay.classList.add('open');
        spotlightInput.value = '';
        spotIdx = 0;
        renderSpotlight();
        window.setTimeout(() => spotlightInput.focus(), 10);
      }

      function closeSpotlight() {
        if (spotlightOverlay) spotlightOverlay.classList.remove('open');
      }

      if (spotlightOverlay) {
        spotlightOverlay.addEventListener('click', (e) => {
          if (e.target === spotlightOverlay) closeSpotlight();
        });
        spotlightInput.addEventListener('input', () => {
          spotIdx = 0;
          renderSpotlight();
        });
        spotlightInput.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (spotItems.length) spotIdx = (spotIdx + 1) % spotItems.length;
            renderSpotlight();
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (spotItems.length) spotIdx = (spotIdx - 1 + spotItems.length) % spotItems.length;
            renderSpotlight();
          } else if (e.key === 'Enter') {
            e.preventDefault();
            const chosen = spotItems[spotIdx];
            if (chosen) {
              closeSpotlight();
              chosen.run();
            }
          }
        });
      }

      // App 1: Program Manager
      function openProgramManager() {
        const win = createWindow({
          id: 'program-manager',
          title: 'Program Manager',
          icon: '🖥️',
          left: 24,
          top: 38,
          width: Math.min(760, window.innerWidth - 48),
          height: Math.min(500, window.innerHeight - 110),
          status: 'Double-click or click Launch | Press Ctrl+K for Quick Launcher',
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

      function isEmbeddablePortalUrl(url) {
        try {
          const parsed = new URL(url);
          if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
          const host = parsed.hostname.toLowerCase();
          if (host === 'github.com' || host.endsWith('.github.com')) return false;
          return true;
        } catch {
          return false;
        }
      }

      function openPortalWindow(opts) {
        const url = String(opts.url || '');
        const title = String(opts.title || url || 'Portal');
        const icon = opts.icon || '🌐';
        const description = opts.description || 'External Awesome-OS portal.';
        const winId = 'portal-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        const embeddable = isEmbeddablePortalUrl(url);

        const win = createWindow({
          id: winId,
          title,
          icon,
          left: 84,
          top: 52,
          width: Math.min(780, window.innerWidth - 60),
          height: Math.min(520, window.innerHeight - 110),
          status: embeddable ? 'Preview loaded — use Open in New Tab ↗ if blocked by browser' : 'Direct external link (embedding disabled by host)',
        });

        const wrap = document.createElement('div');
        wrap.className = 'fm-wrap';

        const toolbar = document.createElement('div');
        toolbar.className = 'win-toolbar';

        const urlLabel = document.createElement('span');
        urlLabel.style.flex = '1';
        urlLabel.style.minWidth = '0';
        urlLabel.style.overflow = 'hidden';
        urlLabel.style.textOverflow = 'ellipsis';
        urlLabel.style.whiteSpace = 'nowrap';
        urlLabel.style.fontFamily = 'var(--mono-font)';
        urlLabel.style.fontSize = '11px';
        urlLabel.title = url;
        urlLabel.textContent = url;
        toolbar.appendChild(urlLabel);

        const openNewTab = document.createElement('a');
        openNewTab.className = 'ui-btn';
        openNewTab.style.textDecoration = 'none';
        openNewTab.style.whiteSpace = 'nowrap';
        openNewTab.href = url;
        openNewTab.target = '_blank';
        openNewTab.rel = 'noopener noreferrer';
        openNewTab.textContent = 'Open in New Tab ↗';

        if (embeddable) {
          const reloadBtn = document.createElement('button');
          reloadBtn.type = 'button';
          reloadBtn.textContent = 'Reload';
          const iframe = document.createElement('iframe');
          iframe.src = url;
          iframe.title = title;
          iframe.style.flex = '1';
          iframe.style.width = '100%';
          iframe.style.border = 'none';
          iframe.style.background = '#ffffff';
          iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups');
          iframe.setAttribute('referrerpolicy', 'no-referrer');
          iframe.loading = 'lazy';
          reloadBtn.onclick = () => {
            iframe.src = url;
            win.setStatus('Reloading ' + url);
          };
          toolbar.appendChild(reloadBtn);
          toolbar.appendChild(openNewTab);

          const note = document.createElement('div');
          note.style.padding = '5px 8px';
          note.style.fontSize = '11px';
          note.style.borderBottom = '1px solid var(--border-dark)';
          note.style.background = 'var(--chrome-bg)';
          note.innerHTML = 'If this page appears blank or refuses to load inside the desktop frame, click <strong>Open in New Tab ↗</strong>.';

          wrap.appendChild(toolbar);
          wrap.appendChild(note);
          wrap.appendChild(iframe);
        } else {
          const copyBtn = document.createElement('button');
          copyBtn.type = 'button';
          copyBtn.textContent = 'Copy URL';
          copyBtn.onclick = () => {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(url).then(
                () => showToast('Copied URL', url),
                () => showToast('Copy unavailable', 'Use Open in New Tab ↗ instead.'),
              );
            } else {
              showToast('Copy unavailable', 'Use Open in New Tab ↗ instead.');
            }
          };
          toolbar.appendChild(copyBtn);
          toolbar.appendChild(openNewTab);

          const card = document.createElement('div');
          card.className = 'help-wrap';
          card.innerHTML =
            '<h2>' + icon + ' ' + escapeText(title) + '</h2>' +
            '<p>' + escapeText(description) + '</p>' +
            '<p>This site does not allow embedding inside an iframe (for example, GitHub sends frame-blocking security headers). Open it directly in a new tab:</p>' +
            '<p><a class="ui-btn" style="text-decoration:none;display:inline-block;" href="' + escapeText(url) + '" target="_blank" rel="noopener noreferrer">Open in New Tab ↗</a></p>';

          wrap.appendChild(toolbar);
          wrap.appendChild(card);
        }

        win.body.innerHTML = '';
        win.body.appendChild(wrap);
      }

      function launchProgramItem(item) {
        if (item.kind === 'link') {
          openPortalWindow({
            title: item.label,
            icon: item.icon,
            url: item.target,
            description: item.description,
          });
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
          case 'recycle-bin': openRecycleBin(); break;
          case 'task-manager': openTaskManager(); break;
          case 'capability-store': openCapabilityStore(); break;
          case 'spotlight': openSpotlight(); break;
          case 'file-integrity': openFileIntegrity(); break;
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
          width: 580,
          height: 360,
          status: 'Shared localStorage virtual filesystem',
          onClose() { vfsListeners.delete(renderList); },
        });

        const wrap = document.createElement('div');
        wrap.className = 'fm-wrap';

        const toolbar = document.createElement('div');
        toolbar.className = 'win-toolbar';
        toolbar.innerHTML =
          '<button type="button" data-act="new-file">+ File</button>' +
          '<button type="button" data-act="new-folder">+ Folder</button>' +
          '<button type="button" data-act="open">Open</button>' +
          '<button type="button" data-act="rename">Rename</button>' +
          '<button type="button" data-act="delete">Delete to Bin</button>' +
          '<button type="button" data-act="hash">SHA-256</button>' +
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
          win.setStatus(entries.length + ' item(s) | ' + trash.length + ' in Recycle Bin');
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
            if (vfs[p] !== undefined) { window.alert('File already exists: ' + p); return; }
            vfs[p] = '';
            selectedPath = p;
            notifyVfsChanged();
            openNotepad(p);
          } else if (act === 'new-folder') {
            const raw = window.prompt('New folder name:', 'projects');
            if (!raw) return;
            const p = normalizePath(raw).replace(/\\/+$/, '') + '/';
            if (p === '/') return;
            vfs[p] = null;
            selectedPath = p;
            notifyVfsChanged();
          } else if (act === 'open') {
            if (!selectedPath || isDirPath(selectedPath)) { window.alert('Select a file first.'); return; }
            openNotepad(selectedPath);
          } else if (act === 'rename') {
            if (!selectedPath) { window.alert('Select a file or folder first.'); return; }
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
            if (!selectedPath) { window.alert('Select a file or folder first.'); return; }
            moveToTrash(selectedPath);
            selectedPath = null;
          } else if (act === 'hash') {
            if (!selectedPath || isDirPath(selectedPath)) { window.alert('Select a file first.'); return; }
            openFileIntegrity(selectedPath);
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
              if (vfs[p] === undefined || isDirPath(p)) { window.alert('File not found: ' + p); return; }
              loadFileIntoNotepad(p);
            } else if (act === 'save') {
              const target = notepadCurrentFile || normalizePath(window.prompt('Save file as:', 'untitled.txt') || '');
              if (!target) return;
              vfs[target] = textarea.value;
              notepadCurrentFile = target;
              notifyVfsChanged();
              win.setTitle('Notepad — ' + target);
              win.setStatus('Saved ' + target + ' (' + textarea.value.length + ' B)');
              showToast('Saved', target);
            } else if (act === 'save-as') {
              const target = normalizePath(window.prompt('Save file as:', notepadCurrentFile || 'copy.txt') || '');
              if (!target) return;
              vfs[target] = textarea.value;
              notepadCurrentFile = target;
              notifyVfsChanged();
              win.setTitle('Notepad — ' + target);
              win.setStatus('Saved ' + target + ' (' + textarea.value.length + ' B)');
              showToast('Saved', target);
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

        if (filePath) loadFileIntoNotepad(filePath);
        else if (!notepadCurrentFile) loadFileIntoNotepad('README.txt');
      }

      // App 4: Terminal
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
        inputRow.innerHTML = '<span class="term-prompt">A:\\\\&gt;</span><input type="text" class="term-input" autocomplete="off" aria-label="Terminal command" />';
        const input = inputRow.querySelector('.term-input');

        wrap.appendChild(output);
        wrap.appendChild(inputRow);
        win.body.innerHTML = '';
        win.body.appendChild(wrap);

        function print(line) {
          output.textContent += line + '\\n';
          output.scrollTop = output.scrollHeight;
        }

        print('Awesome-OS Command Prompt [' + prefs.mode + ']');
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
              print('Commands: help, ls, cat <file>, mkdir <dir>, write <file> <text>, rm <file>, mode <win311|classic95|modern-glass>, date, version, clear, whoami');
              break;
            case 'ls':
              print(listVfsEntries().join('\\n') || '(empty)');
              break;
            case 'cat': {
              const p = normalizePath(rest[0] || '');
              if (!p || vfs[p] === undefined || isDirPath(p)) print('Error: file not found: ' + (p || '(missing path)'));
              else print(String(vfs[p]));
              break;
            }
            case 'mkdir': {
              const rawDir = rest[0] || '';
              if (!rawDir) print('Usage: mkdir <dir>');
              else {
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
              if (!p) print('Usage: write <file> <text>');
              else {
                vfs[p] = text;
                notifyVfsChanged();
                print('Wrote ' + text.length + ' B to ' + p);
              }
              break;
            }
            case 'rm': {
              const p = normalizePath(rest[0] || '');
              if (!p || !moveToTrash(p)) print('Error: not found: ' + (p || '(missing path)'));
              else print('Moved ' + p + ' to Recycle Bin');
              break;
            }
            case 'mode': {
              const target = rest[0];
              if (target && CONFIG.shellModes.includes(target)) {
                setShellMode(target, true);
                print('Switched shell mode to ' + target);
              } else {
                print('Usage: mode <' + CONFIG.shellModes.join('|') + '> (current: ' + prefs.mode + ')');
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
              print('awesome-os-user@local (shell=' + prefs.mode + ')');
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
          left: 150,
          top: 62,
          width: 580,
          height: 440,
          status: 'Switch shell modes, desktop themes, and font size',
        });

        function render() {
          const wrap = document.createElement('div');
          wrap.className = 'cp-wrap';

          const modeSec = document.createElement('div');
          modeSec.className = 'cp-section';
          modeSec.innerHTML = '<h3>Shell Mode (Live Switch)</h3>';
          const modeRow = document.createElement('div');
          modeRow.style.display = 'flex';
          modeRow.style.flexWrap = 'wrap';
          modeRow.style.gap = '8px';
          for (const m of CONFIG.shellModes) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ui-btn';
            btn.textContent = (prefs.mode === m ? '● ' : '○ ') + m;
            btn.onclick = () => {
              setShellMode(m, true);
              render();
            };
            modeRow.appendChild(btn);
          }
          modeSec.appendChild(modeRow);

          const themeSec = document.createElement('div');
          themeSec.className = 'cp-section';
          themeSec.innerHTML = '<h3>Desktop Theme (' + CONFIG.themes.length + ' themes)</h3>';
          const themeGrid = document.createElement('div');
          themeGrid.className = 'cp-theme-grid';

          for (const t of CONFIG.themes) {
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'cp-card' + (prefs.themeId === t.id ? ' active' : '');
            card.innerHTML =
              '<div class="cp-swatch" style="background:' + t.desktopBg + ';"></div>' +
              '<strong>' + escapeText(t.name) + '</strong>' +
              '<div style="font-size:11px;opacity:0.8;margin-top:2px;">' + escapeText(t.description) + '</div>';
            card.onclick = () => {
              setTheme(t.id, true);
              render();
            };
            themeGrid.appendChild(card);
          }
          themeSec.appendChild(themeGrid);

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

          wrap.appendChild(modeSec);
          wrap.appendChild(themeSec);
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
              current = '0'; acc = null; op = null; resetNext = false;
            } else if (/^[0-9]$/.test(k)) {
              if (current === '0' || resetNext) { current = k; resetNext = false; }
              else { current += k; }
            } else if (k === '=') {
              if (op !== null && acc !== null) {
                const res = compute(acc, Number(current), op);
                current = Number.isFinite(res) ? String(Math.round(res * 1e9) / 1e9) : 'Error';
                acc = null; op = null; resetNext = true;
              }
            } else {
              const num = Number(current);
              if (acc !== null && op !== null && !resetNext) {
                const res = compute(acc, num, op);
                acc = Number.isFinite(res) ? res : 0;
                current = Number.isFinite(res) ? String(Math.round(res * 1e9) / 1e9) : 'Error';
              } else { acc = num; }
              op = k; resetNext = true;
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

      // App 7: Clock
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
          onClose() { if (timerId !== null) window.clearInterval(timerId); },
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
          hourHand.setAttribute('transform', 'rotate(' + ((h % 12) * 30 + m * 0.5) + ' 60 60)');
          minuteHand.setAttribute('transform', 'rotate(' + (m * 6 + s * 0.1) + ' 60 60)');
          secondHand.setAttribute('transform', 'rotate(' + (s * 6) + ' 60 60)');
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

      // App 8: Recycle Bin
      function openRecycleBin() {
        const win = createWindow({
          id: 'recycle-bin',
          title: 'Recycle Bin',
          icon: '🗑️',
          left: 118,
          top: 86,
          width: 520,
          height: 340,
          status: 'Safely deleted files can be restored here',
          onClose() { trashListeners.delete(render); },
        });

        function render() {
          const wrap = document.createElement('div');
          wrap.className = 'fm-wrap';

          const toolbar = document.createElement('div');
          toolbar.className = 'win-toolbar';
          const emptyBtn = document.createElement('button');
          emptyBtn.type = 'button';
          emptyBtn.textContent = 'Empty Bin';
          emptyBtn.disabled = trash.length === 0;
          emptyBtn.onclick = () => {
            if (!trash.length) return;
            if (!window.confirm('Permanently delete ' + trash.length + ' item(s) from the Recycle Bin?')) return;
            trash = [];
            notifyTrashChanged();
            showToast('Recycle Bin Emptied', 'All deleted items were permanently removed.');
          };
          toolbar.appendChild(emptyBtn);

          const listDiv = document.createElement('div');
          listDiv.className = 'fm-list';

          if (trash.length === 0) {
            listDiv.innerHTML = '<div style="padding:18px;opacity:0.75;">Recycle Bin is empty.</div>';
          } else {
            const table = document.createElement('table');
            table.className = 'fm-table';
            table.innerHTML = '<thead><tr><th>Name</th><th>Deleted</th><th>Action</th></tr></thead>';
            const tbody = document.createElement('tbody');
            trash.forEach((item, idx) => {
              const tr = document.createElement('tr');
              const when = item.deletedAt ? String(item.deletedAt).slice(0, 19).replace('T', ' ') : '';
              tr.innerHTML =
                '<td>' + (item.isDir ? '📁 ' : '📄 ') + escapeText(item.path) + '</td>' +
                '<td style="font-size:11px;opacity:0.8;">' + escapeText(when) + '</td>' +
                '<td></td>';
              const restoreBtn = document.createElement('button');
              restoreBtn.type = 'button';
              restoreBtn.className = 'ui-btn';
              restoreBtn.textContent = 'Restore';
              restoreBtn.onclick = () => {
                vfs[item.path] = item.content;
                trash.splice(idx, 1);
                notifyVfsChanged();
                notifyTrashChanged();
                showToast('Restored', item.path);
              };
              tr.lastChild.appendChild(restoreBtn);
              tbody.appendChild(tr);
            });
            table.appendChild(tbody);
            listDiv.appendChild(table);
          }

          wrap.appendChild(toolbar);
          wrap.appendChild(listDiv);
          win.body.innerHTML = '';
          win.body.appendChild(wrap);
          win.setStatus(trash.length + ' item(s) in Recycle Bin');
        }

        trashListeners.add(render);
        render();
      }

      // App 9: Task Manager / System Monitor
      function openTaskManager() {
        const win = createWindow({
          id: 'task-manager',
          title: 'Task Manager',
          icon: '📊',
          left: 146,
          top: 76,
          width: 560,
          height: 410,
          status: 'Live system status and open windows',
          onClose() {
            winListeners.delete(render);
            vfsListeners.delete(render);
            trashListeners.delete(render);
          },
        });

        function render() {
          const entries = listVfsEntries();
          const fileCount = entries.filter((k) => !isDirPath(k)).length;
          const totalBytes = entries.reduce((sum, k) => sum + (isDirPath(k) ? 0 : String(vfs[k] ?? '').length), 0);

          const wrap = document.createElement('div');
          wrap.className = 'app-pad';

          const stats = document.createElement('div');
          stats.className = 'stat-row';
          stats.innerHTML =
            '<div class="stat-card"><div class="stat-val">' + windows.size + '</div><div class="stat-lbl">Open Windows</div></div>' +
            '<div class="stat-card"><div class="stat-val">' + escapeText(prefs.mode) + '</div><div class="stat-lbl">Shell Mode</div></div>' +
            '<div class="stat-card"><div class="stat-val">' + fileCount + '</div><div class="stat-lbl">VFS Files (' + totalBytes + ' B)</div></div>' +
            '<div class="stat-card"><div class="stat-val">' + trash.length + '</div><div class="stat-lbl">Recycle Bin</div></div>';
          wrap.appendChild(stats);

          const winSec = document.createElement('div');
          winSec.className = 'cp-section';
          winSec.innerHTML = '<h3>Running Windows</h3>';
          const table = document.createElement('table');
          table.className = 'fm-table';
          table.innerHTML = '<thead><tr><th>Window</th><th>WS</th><th>State</th><th>Actions</th></tr></thead>';
          const tbody = document.createElement('tbody');
          for (const w of windows.values()) {
            const tr = document.createElement('tr');
            const state = w.minimized ? 'Minimized' : (w.id === activeWindowId ? 'Active' : 'Open');
            tr.innerHTML =
              '<td>' + w.icon + ' ' + escapeText(w.title) + '</td>' +
              '<td>' + w.workspace + '</td>' +
              '<td>' + state + '</td>' +
              '<td style="display:flex;gap:4px;"></td>';
            const focusBtn = document.createElement('button');
            focusBtn.type = 'button';
            focusBtn.className = 'ui-btn';
            focusBtn.textContent = 'Focus';
            focusBtn.onclick = () => focusWindow(w.id);
            const closeBtn = document.createElement('button');
            closeBtn.type = 'button';
            closeBtn.className = 'ui-btn';
            closeBtn.textContent = 'Close';
            closeBtn.onclick = () => closeWindow(w.id);
            tr.lastChild.appendChild(focusBtn);
            tr.lastChild.appendChild(closeBtn);
            tbody.appendChild(tr);
          }
          table.appendChild(tbody);
          winSec.appendChild(table);
          wrap.appendChild(winSec);

          const capSec = document.createElement('div');
          capSec.className = 'cp-section';
          capSec.innerHTML =
            '<h3>Awesome-OS Core Capabilities</h3>' +
            '<div style="font-size:12px;line-height:1.6;">' +
            '• <code>cap-desktop</code> — Active shell (' + escapeText(prefs.mode) + ')<br/>' +
            '• <code>cap-wm</code> — Window manager &amp; workspaces 1..5<br/>' +
            '• <code>cap-notebook</code> — Everyday Guides &amp; Notebooks<br/>' +
            '• <code>cap-labels</code> &amp; <code>cap-noqtis</code> — Safety &amp; post-quantum trust<br/>' +
            '• <code>WebCrypto SHA-256</code> — Local private integrity checking' +
            '</div>';
          wrap.appendChild(capSec);

          win.body.innerHTML = '';
          win.body.appendChild(wrap);
        }

        winListeners.add(render);
        vfsListeners.add(render);
        trashListeners.add(render);
        render();
      }

      // App 10: Capability Store (App Store)
      function openCapabilityStore() {
        const win = createWindow({
          id: 'capability-store',
          title: 'App Store — Awesome-OS Portals',
          icon: '🛍️',
          left: 90,
          top: 56,
          width: 640,
          height: 440,
          status: 'Friendly browser for live Awesome-OS apps and web portals',
        });

        const wrap = document.createElement('div');
        wrap.className = 'app-pad';
        wrap.innerHTML =
          '<div style="font-size:12px;opacity:0.88;">Discover live Awesome-OS tools and guides. Preview embeddable web portals inside the desktop or open any app in a new tab.</div>';

        const grid = document.createElement('div');
        grid.className = 'store-grid';

        for (const item of CONFIG.storeCatalog) {
          const card = document.createElement('div');
          card.className = 'store-card';
          card.innerHTML =
            '<div style="font-size:22px;">' + item.icon + '</div>' +
            '<strong>' + escapeText(item.name) + '</strong>' +
            '<div style="font-size:10px;opacity:0.7;text-transform:uppercase;">' + escapeText(item.category) + '</div>' +
            '<div style="font-size:11px;line-height:1.4;flex:1;">' + escapeText(item.description) + '</div>';
          const actions = document.createElement('div');
          actions.style.display = 'flex';
          actions.style.gap = '4px';
          actions.style.marginTop = '4px';
          const previewBtn = document.createElement('button');
          previewBtn.type = 'button';
          previewBtn.className = 'ui-btn';
          previewBtn.style.flex = '1';
          previewBtn.textContent = isEmbeddablePortalUrl(item.url) ? 'Preview' : 'Details';
          previewBtn.onclick = () => openPortalWindow({
            title: item.name,
            icon: item.icon,
            url: item.url,
            description: item.description,
          });
          const openBtn = document.createElement('a');
          openBtn.className = 'ui-btn';
          openBtn.style.textDecoration = 'none';
          openBtn.style.textAlign = 'center';
          openBtn.style.whiteSpace = 'nowrap';
          openBtn.href = item.url;
          openBtn.target = '_blank';
          openBtn.rel = 'noopener noreferrer';
          openBtn.textContent = 'Open in New Tab ↗';
          actions.appendChild(previewBtn);
          actions.appendChild(openBtn);
          card.appendChild(actions);
          grid.appendChild(card);
        }

        wrap.appendChild(grid);
        win.body.innerHTML = '';
        win.body.appendChild(wrap);
      }

      // App 11: File Integrity Checker (WebCrypto SHA-256)
      function openFileIntegrity(initialVfsPath) {
        const win = createWindow({
          id: 'file-integrity',
          title: 'File Integrity Checker (SHA-256)',
          icon: '✅',
          left: 132,
          top: 84,
          width: 540,
          height: 390,
          status: '100% local WebCrypto SHA-256 — files never leave your browser',
        });

        const wrap = document.createElement('div');
        wrap.className = 'app-pad';

        const intro = document.createElement('div');
        intro.style.fontSize = '12px';
        intro.textContent = 'Check a SHA-256 digital fingerprint on any virtual file or local file. Everything runs privately inside your browser — nothing is uploaded.';
        wrap.appendChild(intro);

        const vfsRow = document.createElement('div');
        vfsRow.style.display = 'flex';
        vfsRow.style.gap = '6px';
        vfsRow.style.alignItems = 'center';
        const sel = document.createElement('select');
        sel.className = 'input-inline';
        sel.style.flex = '1';
        const files = listVfsEntries().filter((k) => !isDirPath(k));
        for (const f of files) {
          const opt = document.createElement('option');
          opt.value = f;
          opt.textContent = f;
          if (f === initialVfsPath) opt.selected = true;
          sel.appendChild(opt);
        }
        const checkVfsBtn = document.createElement('button');
        checkVfsBtn.type = 'button';
        checkVfsBtn.className = 'ui-btn';
        checkVfsBtn.textContent = 'Check VFS File';
        vfsRow.appendChild(sel);
        vfsRow.appendChild(checkVfsBtn);
        wrap.appendChild(vfsRow);

        const dropZone = document.createElement('div');
        dropZone.className = 'drop-zone';
        dropZone.innerHTML = '<strong>Drop a local file here</strong> or click to pick one<br/><span style="font-size:11px;opacity:0.75;">Checked privately with WebCrypto SHA-256</span>';
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.style.display = 'none';
        dropZone.onclick = () => fileInput.click();
        wrap.appendChild(dropZone);
        wrap.appendChild(fileInput);

        const expectedInput = document.createElement('input');
        expectedInput.type = 'text';
        expectedInput.className = 'input-inline';
        expectedInput.placeholder = 'Optional: paste expected SHA-256 fingerprint to compare...';
        wrap.appendChild(expectedInput);

        const resultBox = document.createElement('div');
        resultBox.className = 'hash-out';
        resultBox.textContent = 'Waiting for a file...';
        wrap.appendChild(resultBox);

        let lastHash = '';
        let lastLabel = '';

        function renderResult() {
          if (!lastHash) return;
          const exp = expectedInput.value.trim().toLowerCase();
          let matchLine = '';
          if (exp) {
            matchLine = exp === lastHash ? '\\nMATCH: Fingerprint matches expected value.' : '\\nMISMATCH: Fingerprint does NOT match expected value.';
          }
          resultBox.textContent = lastLabel + '\\nSHA-256: ' + lastHash + matchLine;
        }

        async function computeSha256(bytes, label) {
          if (!window.crypto || !window.crypto.subtle) {
            resultBox.textContent = 'WebCrypto SHA-256 is not available in this browser context.';
            return;
          }
          const digest = await window.crypto.subtle.digest('SHA-256', bytes);
          lastHash = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
          lastLabel = 'File: ' + label + ' (' + bytes.byteLength + ' B)';
          renderResult();
          win.setStatus('Computed SHA-256 for ' + label);
        }

        checkVfsBtn.onclick = () => {
          const p = sel.value;
          if (!p || vfs[p] === undefined) return;
          const enc = new TextEncoder().encode(String(vfs[p] ?? ''));
          void computeSha256(enc, p);
        };

        async function handleLocalFile(file) {
          if (!file) return;
          const buf = await file.arrayBuffer();
          void computeSha256(new Uint8Array(buf), file.name);
        }

        fileInput.addEventListener('change', () => handleLocalFile(fileInput.files && fileInput.files[0]));
        dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('dragover'); });
        dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
        dropZone.addEventListener('drop', (e) => {
          e.preventDefault();
          dropZone.classList.remove('dragover');
          const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
          void handleLocalFile(f);
        });
        expectedInput.addEventListener('input', renderResult);

        win.body.innerHTML = '';
        win.body.appendChild(wrap);
        if (initialVfsPath && vfs[initialVfsPath] !== undefined && !isDirPath(initialVfsPath)) {
          const enc = new TextEncoder().encode(String(vfs[initialVfsPath] ?? ''));
          void computeSha256(enc, initialVfsPath);
        }
      }

      // App 12: Help / Everyday Guides
      function openHelp() {
        const win = createWindow({
          id: 'help',
          title: 'Help / Everyday Guides',
          icon: '❓',
          left: 130,
          top: 72,
          width: 520,
          height: 390,
          status: 'Awesome-OS Everyday Guides',
        });

        win.body.innerHTML =
          '<div class="help-wrap">' +
          '<h2>Awesome-OS Desktop — Shell Mode Ladder</h2>' +
          '<p>Runs 100% locally in your browser with zero external dependencies. Switch live between <code>win311</code>, <code>classic95</code>, and <code>modern-glass</code> in Control Panel or via <code>?mode=...</code>.</p>' +
          '<h3>Keyboard Shortcuts</h3>' +
          '<ul>' +
          '<li><code>Ctrl+K</code>: Open Spotlight / Quick Launcher</li>' +
          '<li><code>Alt+Tab</code>: Cycle active window</li>' +
          '<li><code>Alt+F4</code>: Close active window</li>' +
          '<li><code>Esc</code>: Close Spotlight or Start Menu</li>' +
          '</ul>' +
          '<h3>Included Applications</h3>' +
          '<ul>' +
          '<li><strong>Program Manager</strong>, <strong>File Manager</strong>, <strong>Recycle Bin</strong>, <strong>Notepad</strong>, <strong>Terminal</strong>, <strong>Control Panel</strong></li>' +
          '<li><strong>Task Manager</strong>, <strong>App Store</strong>, <strong>Quick Launcher</strong>, <strong>Integrity Check (SHA-256)</strong>, <strong>Calculator</strong>, <strong>Clock</strong></li>' +
          '</ul>' +
          '<h3>Portals</h3>' +
          '<ul>' +
          '<li><a href="' + escapeText(CONFIG.links.notebookUrl) + '" target="_blank" rel="noopener">Awesome-OS Everyday Guides &amp; Notebooks</a></li>' +
          '<li><a href="' + escapeText(CONFIG.links.installerUrl) + '" target="_blank" rel="noopener">Awesome-OS Installer</a></li>' +
          '<li><a href="' + escapeText(CONFIG.links.repoUrl) + '" target="_blank" rel="noopener">cap-desktop Source Repository</a></li>' +
          '</ul>' +
          '</div>';
      }

      const kioskConfig = getKioskConfig();
      applyPrefs();
      renderShellBars();
      if (kioskConfig.enabled) {
        document.body.setAttribute('data-kiosk', 'true');
        const kioskTargets = {
          'file-manager': openFileManager,
          'notepad': openNotepad,
          'terminal': openTerminal,
          'control-panel': openControlPanel,
          'calculator': openCalculator,
          'clock': openClock,
          'help': openHelp,
          'recycle-bin': openRecycleBin,
          'task-manager': openTaskManager,
          'capability-store': openCapabilityStore,
          'spotlight': openSpotlight,
          'file-integrity': openFileIntegrity,
        };
        const launcher = Object.prototype.hasOwnProperty.call(kioskTargets, kioskConfig.app)
          ? kioskTargets[kioskConfig.app]
          : openNotepad;
        launcher();
      } else {
        openProgramManager();
        if (prefs.mode === 'modern-glass') {
          showToast('Liquid Glass Ready', 'Use top workspaces 1–5 or press Ctrl+K to search.');
        }
      }
    })();
  </script>
  <script src="https://awesome-os.github.io/nav.js" defer></script>
</body>
</html>
`;
}
