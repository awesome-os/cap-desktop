/**
 * @file src/builtins.mts
 * @description Canonical installable extension manifests for all 12 built-in
 * `cap-desktop` applications, plus a helper to seed them into a
 * `DesktopExtensionRegistry`.
 *
 * Implements awesome-os/cap-desktop#7.
 * Zero npm dependencies, erasableSyntaxOnly TypeScript (.mts).
 */
import type { DesktopExtensionManifest } from './manifest.mts';
import type {
  DesktopExtensionRegistry,
  InstalledExtensionRecord,
} from './registry.mts';

export const BUILTIN_APP_VERSION = '0.0.0-t9c91c69f.b588c6eb.72b8839b.0';

export const BUILTIN_APP_MANIFESTS: readonly DesktopExtensionManifest[] = [
  {
    schemaVersion: 1,
    id: 'io.github.awesome-os.desktop.file-manager',
    name: 'File Manager',
    kind: 'app',
    version: BUILTIN_APP_VERSION,
    icon: '📁',
    description:
      'Browse, create, rename, and safely delete files in the persistent virtual filesystem.',
    license: 'Apache-2.0',
    entry: 'builtin:file-manager',
    runtime: 'inline',
    launchModes: ['window', 'standalone', 'kiosk'],
    permissions: ['fs', 'storage', 'clipboard'],
    slots: [
      { slot: 'desktop.icons', priority: 10, label: 'File Manager' },
      { slot: 'launcher.apps', priority: 10, label: 'File Manager' },
      { slot: 'dock.items', priority: 10, label: 'File Manager' },
    ],
    defaultBounds: { width: 760, height: 480, minWidth: 420, minHeight: 300 },
    category: 'Main',
  },
  {
    schemaVersion: 1,
    id: 'io.github.awesome-os.desktop.control-panel',
    name: 'Control Panel',
    kind: 'app',
    version: BUILTIN_APP_VERSION,
    icon: '🎛️',
    description:
      'Switch shell modes (win311, classic95, modern-glass), themes, and font size.',
    license: 'Apache-2.0',
    entry: 'builtin:control-panel',
    runtime: 'inline',
    launchModes: ['window', 'standalone', 'kiosk'],
    permissions: ['theme', 'storage', 'windows'],
    slots: [
      { slot: 'desktop.icons', priority: 20, label: 'Control Panel' },
      { slot: 'launcher.apps', priority: 20, label: 'Control Panel' },
      { slot: 'dock.items', priority: 20, label: 'Control Panel' },
      { slot: 'settings.pages', priority: 10, label: 'Appearance & Shell' },
    ],
    defaultBounds: { width: 640, height: 460, minWidth: 380, minHeight: 320 },
    singleInstance: true,
    category: 'Main',
  },
  {
    schemaVersion: 1,
    id: 'io.github.awesome-os.desktop.terminal',
    name: 'Terminal',
    kind: 'app',
    version: BUILTIN_APP_VERSION,
    icon: '⬛',
    description:
      'Interactive command prompt wired to the shared virtual filesystem.',
    license: 'Apache-2.0',
    entry: 'builtin:terminal',
    runtime: 'inline',
    launchModes: ['window', 'standalone', 'kiosk'],
    permissions: ['fs', 'clipboard', 'storage'],
    slots: [
      { slot: 'desktop.icons', priority: 30, label: 'Terminal' },
      { slot: 'launcher.apps', priority: 30, label: 'Terminal' },
      { slot: 'dock.items', priority: 30, label: 'Terminal' },
    ],
    defaultBounds: { width: 700, height: 420, minWidth: 360, minHeight: 240 },
    category: 'Main',
  },
  {
    schemaVersion: 1,
    id: 'io.github.awesome-os.desktop.recycle-bin',
    name: 'Recycle Bin',
    kind: 'app',
    version: BUILTIN_APP_VERSION,
    icon: '🗑️',
    description: 'Recover safely deleted files or permanently empty the bin.',
    license: 'Apache-2.0',
    entry: 'builtin:recycle-bin',
    runtime: 'inline',
    launchModes: ['window', 'standalone', 'kiosk'],
    permissions: ['fs', 'storage'],
    slots: [
      { slot: 'desktop.icons', priority: 40, label: 'Recycle Bin' },
      { slot: 'launcher.apps', priority: 40, label: 'Recycle Bin' },
      { slot: 'dock.items', priority: 70, label: 'Recycle Bin' },
    ],
    defaultBounds: { width: 600, height: 400, minWidth: 360, minHeight: 260 },
    singleInstance: true,
    category: 'Main',
  },
  {
    schemaVersion: 1,
    id: 'io.github.awesome-os.desktop.task-manager',
    name: 'Task Manager',
    kind: 'app',
    version: BUILTIN_APP_VERSION,
    icon: '📊',
    description:
      'Monitor open windows, shell mode, file counts, and Awesome-OS core capabilities.',
    license: 'Apache-2.0',
    entry: 'builtin:task-manager',
    runtime: 'inline',
    launchModes: ['window', 'standalone', 'kiosk'],
    permissions: ['windows', 'fs'],
    slots: [
      { slot: 'desktop.icons', priority: 50, label: 'Task Manager' },
      { slot: 'launcher.apps', priority: 50, label: 'Task Manager' },
      { slot: 'dock.items', priority: 50, label: 'Task Manager' },
    ],
    defaultBounds: { width: 620, height: 440, minWidth: 380, minHeight: 280 },
    singleInstance: true,
    category: 'Main',
  },
  {
    schemaVersion: 1,
    id: 'io.github.awesome-os.desktop.capability-store',
    name: 'App Store',
    kind: 'app',
    version: BUILTIN_APP_VERSION,
    icon: '🛍️',
    description:
      'Friendly catalog browser linking to live Awesome-OS apps and web portals.',
    license: 'Apache-2.0',
    entry: 'builtin:capability-store',
    runtime: 'inline',
    launchModes: ['window', 'standalone', 'kiosk'],
    permissions: ['net', 'storage', 'notifications'],
    slots: [
      { slot: 'desktop.icons', priority: 60, label: 'App Store' },
      { slot: 'launcher.apps', priority: 60, label: 'App Store' },
      { slot: 'dock.items', priority: 40, label: 'App Store' },
    ],
    defaultBounds: { width: 820, height: 540, minWidth: 480, minHeight: 340 },
    singleInstance: true,
    category: 'Main',
  },
  {
    schemaVersion: 1,
    id: 'io.github.awesome-os.desktop.spotlight',
    name: 'Quick Launcher',
    kind: 'app',
    version: BUILTIN_APP_VERSION,
    icon: '🔍',
    description: 'Fuzzy-search apps, files, and everyday guides (Ctrl+K).',
    license: 'Apache-2.0',
    entry: 'builtin:spotlight',
    runtime: 'inline',
    launchModes: ['window', 'standalone', 'kiosk'],
    permissions: ['fs', 'windows'],
    slots: [
      { slot: 'launcher.apps', priority: 5, label: 'Quick Launcher' },
      { slot: 'topbar.right', priority: 20, label: 'Search' },
    ],
    defaultBounds: { width: 560, height: 380, minWidth: 360, minHeight: 240 },
    singleInstance: true,
    category: 'Main',
  },
  {
    schemaVersion: 1,
    id: 'io.github.awesome-os.desktop.notepad',
    name: 'Notepad',
    kind: 'app',
    version: BUILTIN_APP_VERSION,
    icon: '📝',
    description:
      'Plain text editor with Open, Save, and New wired to the virtual filesystem.',
    license: 'Apache-2.0',
    entry: 'builtin:notepad',
    runtime: 'inline',
    launchModes: ['window', 'standalone', 'kiosk'],
    permissions: ['fs', 'clipboard', 'storage'],
    slots: [
      { slot: 'desktop.icons', priority: 70, label: 'Notepad' },
      { slot: 'launcher.apps', priority: 70, label: 'Notepad' },
      { slot: 'dock.items', priority: 60, label: 'Notepad' },
    ],
    defaultBounds: { width: 640, height: 460, minWidth: 340, minHeight: 240 },
    fileAssociations: [
      { extension: '.txt', mimeType: 'text/plain', description: 'Plain text document' },
      { extension: '.md', mimeType: 'text/markdown', description: 'Markdown document' },
    ],
    category: 'Accessories',
  },
  {
    schemaVersion: 1,
    id: 'io.github.awesome-os.desktop.calculator',
    name: 'Calculator',
    kind: 'app',
    version: BUILTIN_APP_VERSION,
    icon: '🧮',
    description: 'Clean 4-function desk calculator (+, -, *, /, C, =).',
    license: 'Apache-2.0',
    entry: 'builtin:calculator',
    runtime: 'inline',
    launchModes: ['window', 'standalone', 'kiosk'],
    permissions: ['clipboard'],
    slots: [
      { slot: 'desktop.icons', priority: 80, label: 'Calculator' },
      { slot: 'launcher.apps', priority: 80, label: 'Calculator' },
    ],
    defaultBounds: { width: 320, height: 420, minWidth: 260, minHeight: 340 },
    category: 'Accessories',
  },
  {
    schemaVersion: 1,
    id: 'io.github.awesome-os.desktop.clock',
    name: 'Clock',
    kind: 'app',
    version: BUILTIN_APP_VERSION,
    icon: '🕒',
    description: 'Live digital and SVG analog desktop clock.',
    license: 'Apache-2.0',
    entry: 'builtin:clock',
    runtime: 'inline',
    launchModes: ['window', 'standalone', 'kiosk'],
    permissions: [],
    slots: [
      { slot: 'desktop.icons', priority: 90, label: 'Clock' },
      { slot: 'launcher.apps', priority: 90, label: 'Clock' },
      { slot: 'topbar.right', priority: 90, label: 'Clock' },
    ],
    defaultBounds: { width: 340, height: 360, minWidth: 240, minHeight: 260 },
    singleInstance: true,
    category: 'Accessories',
  },
  {
    schemaVersion: 1,
    id: 'io.github.awesome-os.desktop.help',
    name: 'Help / Guides',
    kind: 'app',
    version: BUILTIN_APP_VERSION,
    icon: '❓',
    description:
      'Embedded quick-start guide, keyboard shortcuts, and Awesome-OS links.',
    license: 'Apache-2.0',
    entry: 'builtin:help',
    runtime: 'inline',
    launchModes: ['window', 'standalone', 'kiosk'],
    permissions: [],
    slots: [
      { slot: 'desktop.icons', priority: 100, label: 'Help / Guides' },
      { slot: 'launcher.apps', priority: 100, label: 'Help / Guides' },
    ],
    defaultBounds: { width: 680, height: 480, minWidth: 380, minHeight: 300 },
    singleInstance: true,
    category: 'Everyday Guides',
  },
  {
    schemaVersion: 1,
    id: 'io.github.awesome-os.desktop.file-integrity',
    name: 'Integrity Check',
    kind: 'app',
    version: BUILTIN_APP_VERSION,
    icon: '✅',
    description:
      'Private in-browser SHA-256 fingerprint checker for virtual or local files (never uploaded).',
    license: 'Apache-2.0',
    entry: 'builtin:file-integrity',
    runtime: 'inline',
    launchModes: ['window', 'standalone', 'kiosk'],
    permissions: ['fs', 'clipboard'],
    slots: [
      { slot: 'desktop.icons', priority: 110, label: 'Integrity Check' },
      { slot: 'launcher.apps', priority: 110, label: 'Integrity Check' },
    ],
    defaultBounds: { width: 640, height: 440, minWidth: 380, minHeight: 300 },
    category: 'Forensic & Security',
  },
];

/**
 * Seeds all 12 built-in desktop applications into the provided registry.
 * Idempotent: skips manifests that are already installed.
 */
export function seedBuiltinApps(
  registry: DesktopExtensionRegistry,
): readonly InstalledExtensionRecord[] {
  const results: InstalledExtensionRecord[] = [];
  for (const manifest of BUILTIN_APP_MANIFESTS) {
    const existing = registry.getById(manifest.id);
    if (existing) {
      results.push(existing);
    } else {
      results.push(registry.install(manifest, { source: 'builtin' }));
    }
  }
  return results;
}
