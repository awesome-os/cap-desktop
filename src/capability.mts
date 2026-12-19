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

export {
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
  };
}
