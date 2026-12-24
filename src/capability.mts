/**
 * @file src/capability.mts
 * @description Native Capability entrypoint (`io.github.awesome-os.cap-desktop`).
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_SHELL_MODE,
  DESKTOP_THEMES,
  PROGRAM_GROUPS,
  SHELL_MODES,
  renderDesktopHtml,
  type DesktopRenderOptions,
  type DesktopTheme,
  type ProgramGroup,
  type ProgramItem,
  type ProgramItemKind,
  type ShellMode,
} from './index.mts';
import {
  DESKTOP_PERMISSIONS,
  DESKTOP_SLOTS,
  EXTENSION_KINDS,
  EXTENSION_RUNTIMES,
  LAUNCH_MODES,
  validateDesktopExtensionManifest,
  type DesktopExtensionManifest,
  type DesktopPermission,
  type DesktopSlot,
  type ExtensionKind,
  type ExtensionRuntime,
  type LaunchMode,
} from './manifest.mts';
import {
  createDesktopExtensionRegistry,
  createMemoryStorageAdapter,
  type DesktopExtensionRegistry,
  type InstalledExtensionRecord,
  type RegistryStorageAdapter,
  type ResolvedSlotItem,
} from './registry.mts';

export {
  DEFAULT_SHELL_MODE,
  DESKTOP_PERMISSIONS,
  DESKTOP_SLOTS,
  DESKTOP_THEMES,
  EXTENSION_KINDS,
  EXTENSION_RUNTIMES,
  LAUNCH_MODES,
  PROGRAM_GROUPS,
  SHELL_MODES,
  createDesktopExtensionRegistry,
  createMemoryStorageAdapter,
  renderDesktopHtml,
  validateDesktopExtensionManifest,
  type DesktopExtensionManifest,
  type DesktopExtensionRegistry,
  type DesktopPermission,
  type DesktopRenderOptions,
  type DesktopSlot,
  type DesktopTheme,
  type ExtensionKind,
  type ExtensionRuntime,
  type InstalledExtensionRecord,
  type LaunchMode,
  type ProgramGroup,
  type ProgramItem,
  type ProgramItemKind,
  type RegistryStorageAdapter,
  type ResolvedSlotItem,
  type ShellMode,
};

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

export const capabilityManifest = JSON.parse(
  readFileSync(join(root, 'manifest.json'), 'utf8'),
) as Record<string, unknown>;

export function createDesktopCapability() {
  return {
    'desktop.modes': () => SHELL_MODES,
    'desktop.groups': () => PROGRAM_GROUPS,
    'desktop.themes': () => DESKTOP_THEMES,
    'desktop.renderHtml': (options?: DesktopRenderOptions) =>
      renderDesktopHtml(options),
    'desktop.validateManifest': (input: unknown) =>
      validateDesktopExtensionManifest(input),
    'desktop.createRegistry': (options?: {
      readonly storage?: RegistryStorageAdapter;
      readonly seed?: readonly DesktopExtensionManifest[];
    }) => createDesktopExtensionRegistry(options),
  };
}
