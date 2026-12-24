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
import {
  DESKTOP_UI_ELEMENTS,
  DESKTOP_UI_KIT,
  DesktopRoot,
  createDesktopVNode,
  getUnifiedUiKitBrowserModule,
  themeToCssVars,
  type DesktopVNode,
} from './ui-kit.mts';
import {
  ExtensionUnmountedError,
  PermissionDeniedError,
  createCapabilityBridge,
  createExtensionHost,
} from './sandbox.mts';
import {
  classifyTripletDrift,
  createExtensionLifecycleManager,
  inspectPermissions,
  parseSemVerTriplet,
  type TripletDrift,
} from './lifecycle.mts';
import {
  BUILTIN_APP_MANIFESTS,
  BUILTIN_APP_VERSION,
  seedBuiltinApps,
} from './builtins.mts';

export {
  BUILTIN_APP_MANIFESTS,
  BUILTIN_APP_VERSION,
  DEFAULT_SHELL_MODE,
  DESKTOP_PERMISSIONS,
  DESKTOP_SLOTS,
  DESKTOP_THEMES,
  DESKTOP_UI_ELEMENTS,
  DESKTOP_UI_KIT,
  DesktopRoot,
  EXTENSION_KINDS,
  EXTENSION_RUNTIMES,
  ExtensionUnmountedError,
  LAUNCH_MODES,
  PROGRAM_GROUPS,
  PermissionDeniedError,
  SHELL_MODES,
  classifyTripletDrift,
  createCapabilityBridge,
  createDesktopExtensionRegistry,
  createDesktopVNode,
  createExtensionHost,
  createExtensionLifecycleManager,
  createMemoryStorageAdapter,
  getUnifiedUiKitBrowserModule,
  inspectPermissions,
  parseSemVerTriplet,
  renderDesktopHtml,
  seedBuiltinApps,
  themeToCssVars,
  validateDesktopExtensionManifest,
  type DesktopExtensionManifest,
  type DesktopExtensionRegistry,
  type DesktopPermission,
  type DesktopRenderOptions,
  type DesktopSlot,
  type DesktopTheme,
  type DesktopVNode,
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
  type TripletDrift,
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
    'desktop.uiKit': () => DESKTOP_UI_KIT,
    'desktop.createHost': () => createExtensionHost(),
    'desktop.createLifecycle': (registry: DesktopExtensionRegistry) =>
      createExtensionLifecycleManager(registry),
    'desktop.builtins': () => BUILTIN_APP_MANIFESTS,
  };
}
