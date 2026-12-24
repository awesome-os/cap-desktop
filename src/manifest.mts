/**
 * @file src/manifest.mts
 * @description Canonical manifest schema and zero-dependency validator for
 * installable Awesome-OS desktop apps, plugins, panel widgets, themes, and
 * ambient modules — including standalone / single-app kiosk display support.
 *
 * Implements awesome-os/cap-desktop#2.
 * Zero npm dependencies, erasableSyntaxOnly TypeScript (.mts).
 */

export const EXTENSION_SCHEMA_VERSION = 1;

export const EXTENSION_KINDS = [
  'app',
  'plugin',
  'widget',
  'theme',
  'ambient',
] as const;
export type ExtensionKind = (typeof EXTENSION_KINDS)[number];

export const EXTENSION_RUNTIMES = [
  'inline',
  'sectium-surface',
  'wasm-worker',
  'iframe-sandbox',
] as const;
export type ExtensionRuntime = (typeof EXTENSION_RUNTIMES)[number];

export const LAUNCH_MODES = [
  'window',
  'standalone',
  'kiosk',
] as const;
export type LaunchMode = (typeof LAUNCH_MODES)[number];

export const DESKTOP_SLOTS = [
  'desktop.icons',
  'topbar.left',
  'topbar.center',
  'topbar.right',
  'dock.items',
  'launcher.apps',
  'quickSettings.tiles',
  'contextMenu.items',
  'settings.pages',
  'desktop.wallpaper',
] as const;
export type DesktopSlot = (typeof DESKTOP_SLOTS)[number];

export const DESKTOP_PERMISSIONS = [
  'fs',
  'net',
  'notifications',
  'clipboard',
  'windows',
  'tray',
  'theme',
  'storage',
] as const;
export type DesktopPermission = (typeof DESKTOP_PERMISSIONS)[number];

export interface ExtensionBounds {
  readonly width: number;
  readonly height: number;
  readonly minWidth?: number;
  readonly minHeight?: number;
}

export interface KioskConfig {
  readonly hideChrome?: boolean;
  readonly autoStart?: boolean;
  readonly exitShortcut?: string;
}

export interface ExtensionSlotContribution {
  readonly slot: DesktopSlot;
  readonly label?: string;
  readonly icon?: string;
  readonly priority?: number;
  readonly target?: string;
}

export interface FileAssociation {
  readonly extension: string;
  readonly mimeType?: string;
  readonly description?: string;
}

export interface DesktopExtensionManifest {
  readonly schemaVersion: 1;
  readonly id: string;
  readonly name: string;
  readonly kind: ExtensionKind;
  readonly version: string;
  readonly icon: string;
  readonly description: string;
  readonly license: string;
  readonly entry: string;
  readonly runtime: ExtensionRuntime;
  readonly launchModes: readonly LaunchMode[];
  readonly permissions: readonly DesktopPermission[];
  readonly slots: readonly ExtensionSlotContribution[];
  readonly defaultBounds?: ExtensionBounds;
  readonly singleInstance?: boolean;
  readonly kiosk?: KioskConfig;
  readonly fileAssociations?: readonly FileAssociation[];
  readonly category?: string;
}

export interface ValidationIssue {
  readonly field: string;
  readonly message: string;
}

export interface ManifestValidationResult {
  readonly ok: boolean;
  readonly errors: readonly ValidationIssue[];
  readonly manifest?: DesktopExtensionManifest;
}

const REVERSE_DNS_ID_RE = /^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/;
const SEMVER_TRIPLET_RE = /^0\.0\.0-t[a-f0-9]{8}\.[a-f0-9]{8}\.[a-f0-9]{8}\.0$/;
const SAFE_ENTRY_RE = /^(https:\/\/|sectium:\/\/|wasm:\/\/|\.\/|\/|builtin:)/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function includesLiteral<T extends string>(
  list: readonly T[],
  value: unknown,
): value is T {
  return typeof value === 'string' && (list as readonly string[]).includes(value);
}

/**
 * Validates an untrusted `osmium.app.json` or `desktop-plugin.json` object.
 * Returns structured errors without throwing.
 */
export function validateDesktopExtensionManifest(
  input: unknown,
): ManifestValidationResult {
  const errors: ValidationIssue[] = [];

  if (!isRecord(input)) {
    return {
      ok: false,
      errors: [{ field: '$', message: 'Manifest must be a JSON object.' }],
    };
  }

  if (input.schemaVersion !== EXTENSION_SCHEMA_VERSION) {
    errors.push({
      field: 'schemaVersion',
      message: `Expected schemaVersion === ${EXTENSION_SCHEMA_VERSION}.`,
    });
  }

  if (!isNonEmptyString(input.id) || !REVERSE_DNS_ID_RE.test(input.id)) {
    errors.push({
      field: 'id',
      message: 'Expected reverse-DNS lowercase identifier (e.g. "io.github.awesome-os.notepad").',
    });
  }

  if (!isNonEmptyString(input.name)) {
    errors.push({ field: 'name', message: 'Must be a non-empty string.' });
  }

  if (!includesLiteral(EXTENSION_KINDS, input.kind)) {
    errors.push({
      field: 'kind',
      message: `Must be one of: ${EXTENSION_KINDS.join(', ')}.`,
    });
  }

  if (!isNonEmptyString(input.version) || !SEMVER_TRIPLET_RE.test(input.version)) {
    errors.push({
      field: 'version',
      message: 'Must be a SemVer-Triplet (0.0.0-t<abi8>.<sig8>.<impl8>.0).',
    });
  }

  if (!isNonEmptyString(input.icon)) {
    errors.push({ field: 'icon', message: 'Must be a non-empty string or emoji.' });
  }

  if (!isNonEmptyString(input.description)) {
    errors.push({ field: 'description', message: 'Must be a non-empty string.' });
  }

  if (!isNonEmptyString(input.license)) {
    errors.push({ field: 'license', message: 'Must be a non-empty SPDX license string.' });
  }

  if (!isNonEmptyString(input.entry) || !SAFE_ENTRY_RE.test(input.entry)) {
    errors.push({
      field: 'entry',
      message: 'Entry must use a safe scheme (https://, sectium://, wasm://, builtin:, ./, or /).',
    });
  }

  if (!includesLiteral(EXTENSION_RUNTIMES, input.runtime)) {
    errors.push({
      field: 'runtime',
      message: `Must be one of: ${EXTENSION_RUNTIMES.join(', ')}.`,
    });
  }

  if (!Array.isArray(input.launchModes) || input.launchModes.length === 0) {
    errors.push({
      field: 'launchModes',
      message: `Must be a non-empty array containing any of: ${LAUNCH_MODES.join(', ')}.`,
    });
  } else {
    for (let i = 0; i < input.launchModes.length; i += 1) {
      if (!includesLiteral(LAUNCH_MODES, input.launchModes[i])) {
        errors.push({
          field: `launchModes[${i}]`,
          message: `Unknown launch mode "${String(input.launchModes[i])}".`,
        });
      }
    }
  }

  if (!Array.isArray(input.permissions)) {
    errors.push({
      field: 'permissions',
      message: 'Must be an array (may be empty for zero-permission extensions).',
    });
  } else {
    for (let i = 0; i < input.permissions.length; i += 1) {
      if (!includesLiteral(DESKTOP_PERMISSIONS, input.permissions[i])) {
        errors.push({
          field: `permissions[${i}]`,
          message: `Unknown permission "${String(input.permissions[i])}".`,
        });
      }
    }
  }

  if (!Array.isArray(input.slots)) {
    errors.push({
      field: 'slots',
      message: 'Must be an array of slot contributions.',
    });
  } else {
    for (let i = 0; i < input.slots.length; i += 1) {
      const entry = input.slots[i];
      if (!isRecord(entry) || !includesLiteral(DESKTOP_SLOTS, entry.slot)) {
        errors.push({
          field: `slots[${i}].slot`,
          message: `Must be one of: ${DESKTOP_SLOTS.join(', ')}.`,
        });
      } else if (entry.priority !== undefined && typeof entry.priority !== 'number') {
        errors.push({
          field: `slots[${i}].priority`,
          message: 'Priority must be a finite number when provided.',
        });
      }
    }
  }

  if (input.defaultBounds !== undefined) {
    if (
      !isRecord(input.defaultBounds) ||
      typeof input.defaultBounds.width !== 'number' ||
      input.defaultBounds.width <= 0 ||
      typeof input.defaultBounds.height !== 'number' ||
      input.defaultBounds.height <= 0
    ) {
      errors.push({
        field: 'defaultBounds',
        message: 'defaultBounds requires positive numeric width and height.',
      });
    }
  }

  if (input.kiosk !== undefined && !isRecord(input.kiosk)) {
    errors.push({
      field: 'kiosk',
      message: 'kiosk must be an object when provided.',
    });
  }

  if (input.fileAssociations !== undefined) {
    if (!Array.isArray(input.fileAssociations)) {
      errors.push({
        field: 'fileAssociations',
        message: 'fileAssociations must be an array when provided.',
      });
    } else {
      for (let i = 0; i < input.fileAssociations.length; i += 1) {
        const assoc = input.fileAssociations[i];
        if (!isRecord(assoc) || !isNonEmptyString(assoc.extension)) {
          errors.push({
            field: `fileAssociations[${i}].extension`,
            message: 'File association must include a non-empty extension.',
          });
        }
      }
    }
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: [],
    manifest: input as unknown as DesktopExtensionManifest,
  };
}
