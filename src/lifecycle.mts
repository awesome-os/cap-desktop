/**
 * @file src/lifecycle.mts
 * @description Install / update / uninstall lifecycle manager for `cap-desktop`
 * extensions supporting capability-registry URIs, OCI/.b8p HTTPS URLs, file://
 * URLs, local paths, and inline manifests with SemVer-Triplet drift detection
 * and permission consent gating.
 *
 * Implements awesome-os/cap-desktop#6.
 * Zero npm dependencies, erasableSyntaxOnly TypeScript (.mts).
 */
import {
  validateDesktopExtensionManifest,
  type DesktopExtensionManifest,
  type DesktopPermission,
} from './manifest.mts';
import type {
  DesktopExtensionRegistry,
  InstalledExtensionRecord,
} from './registry.mts';

export type TripletDrift =
  | 'none'
  | 'impl-only'
  | 'signature-change'
  | 'abi-breaking';

export interface ParsedSemVerTriplet {
  readonly abi: string;
  readonly signature: string;
  readonly impl: string;
}

export type PermissionRiskLevel = 'none' | 'low' | 'elevated';

export interface PermissionInspection {
  readonly permissions: readonly DesktopPermission[];
  readonly riskLevel: PermissionRiskLevel;
  readonly summary: string[];
}

export interface InstallPreview {
  readonly manifest: DesktopExtensionManifest;
  readonly permissions: PermissionInspection;
  readonly driftFromInstalled: TripletDrift | null;
  readonly isUpdate: boolean;
}

export interface UpdateExtensionOptions {
  readonly allowAbiBreaking?: boolean;
  readonly grantedPermissions?: readonly DesktopPermission[];
}

export type ManifestSourceFetcher = (source: string) => Promise<unknown>;

export interface ExtensionLifecycleOptions {
  readonly fetcher?: ManifestSourceFetcher;
}

export interface ExtensionLifecycleManager {
  resolveSource(
    source: string | DesktopExtensionManifest,
  ): Promise<DesktopExtensionManifest>;
  previewInstall(
    manifestOrSource: string | DesktopExtensionManifest,
  ): Promise<InstallPreview>;
  installWithConsent(
    manifestOrSource: string | DesktopExtensionManifest,
    grantedPermissions: readonly DesktopPermission[],
  ): Promise<InstalledExtensionRecord>;
  updateExtension(
    id: string,
    nextManifest: DesktopExtensionManifest | string,
    options?: UpdateExtensionOptions,
  ): Promise<InstalledExtensionRecord>;
  uninstallExtension(id: string): boolean;
}

const SEMVER_TRIPLET_CAPTURE_RE =
  /^0\.0\.0-t([a-f0-9]{8})\.([a-f0-9]{8})\.([a-f0-9]{8})\.0$/;

const ELEVATED_PERMISSIONS = new Set<DesktopPermission>([
  'fs',
  'net',
  'windows',
  'clipboard',
]);

const PERMISSION_SUMMARIES: Record<DesktopPermission, string> = {
  fs: 'Read and write files on the local filesystem.',
  net: 'Make outbound network requests.',
  notifications: 'Display desktop notifications.',
  clipboard: 'Read and modify clipboard contents.',
  windows: 'Create, move, resize, or manage desktop windows.',
  tray: 'Add or update system tray entries.',
  theme: 'Read or modify desktop theme settings.',
  storage: 'Persist extension-scoped local storage data.',
};

/**
 * Parses a SemVer-Triplet string (`0.0.0-t<abi8>.<sig8>.<impl8>.0`).
 * Returns `null` if the string does not match the triplet format.
 */
export function parseSemVerTriplet(
  version: string,
): ParsedSemVerTriplet | null {
  const match = SEMVER_TRIPLET_CAPTURE_RE.exec(version);
  if (!match) {
    return null;
  }
  return {
    abi: match[1],
    signature: match[2],
    impl: match[3],
  };
}

/**
 * Classifies compatibility drift between two SemVer-Triplet versions.
 * Unparseable version strings fail closed as `'abi-breaking'`.
 */
export function classifyTripletDrift(
  currentVersion: string,
  nextVersion: string,
): TripletDrift {
  const current = parseSemVerTriplet(currentVersion);
  const next = parseSemVerTriplet(nextVersion);

  if (!current || !next) {
    return 'abi-breaking';
  }
  if (current.abi !== next.abi) {
    return 'abi-breaking';
  }
  if (current.signature !== next.signature) {
    return 'signature-change';
  }
  if (current.impl !== next.impl) {
    return 'impl-only';
  }
  return 'none';
}

/**
 * Inspects a manifest's requested permissions and computes an overall risk
 * level along with human-readable summaries.
 */
export function inspectPermissions(
  manifest: DesktopExtensionManifest,
): PermissionInspection {
  const permissions = [...manifest.permissions];
  if (permissions.length === 0) {
    return {
      permissions: [],
      riskLevel: 'none',
      summary: [],
    };
  }

  let hasElevated = false;
  const summary: string[] = [];

  for (const permission of permissions) {
    if (ELEVATED_PERMISSIONS.has(permission)) {
      hasElevated = true;
    }
    summary.push(`${permission}: ${PERMISSION_SUMMARIES[permission]}`);
  }

  return {
    permissions,
    riskLevel: hasElevated ? 'elevated' : 'low',
    summary,
  };
}

function validateOrThrow(input: unknown): DesktopExtensionManifest {
  const result = validateDesktopExtensionManifest(input);
  if (!result.ok || !result.manifest) {
    const details = result.errors
      .map((issue) => `${issue.field}: ${issue.message}`)
      .join('; ');
    throw new Error(`Invalid desktop extension manifest: ${details}`);
  }
  return result.manifest;
}

function isLocalPath(source: string): boolean {
  return (
    source.startsWith('./') ||
    source.startsWith('../') ||
    source.startsWith('/') ||
    /^[a-zA-Z]:[\\/]/.test(source)
  );
}

async function defaultFetchManifest(source: string): Promise<unknown> {
  if (source.startsWith('https://')) {
    const response = await fetch(source);
    if (!response.ok) {
      throw new Error(
        `Failed to fetch manifest from "${source}": HTTP ${response.status}`,
      );
    }
    return response.json();
  }

  if (source.startsWith('file://') || isLocalPath(source)) {
    const [{ readFile }, { fileURLToPath }] = await Promise.all([
      import('node:fs/promises'),
      import('node:url'),
    ]);
    const path = source.startsWith('file://') ? fileURLToPath(source) : source;
    const raw = await readFile(path, 'utf8');
    return JSON.parse(raw);
  }

  if (source.startsWith('capability-registry:')) {
    throw new Error(
      `No fetcher configured to resolve "${source}".`,
    );
  }

  throw new Error(`Unsupported extension source: "${source}".`);
}

function isSupportedSourceScheme(source: string): boolean {
  return (
    source.startsWith('https://') ||
    source.startsWith('file://') ||
    source.startsWith('capability-registry:') ||
    isLocalPath(source)
  );
}

/**
 * Creates a lifecycle manager wrapping a `DesktopExtensionRegistry` with
 * source resolution, permission inspection, consent gating, and SemVer-Triplet
 * drift protection.
 */
export function createExtensionLifecycleManager(
  registry: DesktopExtensionRegistry,
  options: ExtensionLifecycleOptions = {},
): ExtensionLifecycleManager {
  const fetcher: ManifestSourceFetcher = options.fetcher ?? defaultFetchManifest;

  async function resolveSource(
    source: string | DesktopExtensionManifest,
  ): Promise<DesktopExtensionManifest> {
    if (typeof source !== 'string') {
      return validateOrThrow(source);
    }

    const trimmed = source.trim();
    if (!trimmed || !isSupportedSourceScheme(trimmed)) {
      throw new Error(`Unsupported extension source: "${source}".`);
    }

    const raw = await fetcher(trimmed);
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    return validateOrThrow(parsed);
  }

  async function previewInstall(
    manifestOrSource: string | DesktopExtensionManifest,
  ): Promise<InstallPreview> {
    const manifest = await resolveSource(manifestOrSource);
    const existing = registry.getById(manifest.id);
    const isUpdate = existing !== undefined;
    const driftFromInstalled = existing
      ? classifyTripletDrift(existing.manifest.version, manifest.version)
      : null;

    return {
      manifest,
      permissions: inspectPermissions(manifest),
      driftFromInstalled,
      isUpdate,
    };
  }

  async function installWithConsent(
    manifestOrSource: string | DesktopExtensionManifest,
    grantedPermissions: readonly DesktopPermission[],
  ): Promise<InstalledExtensionRecord> {
    const manifest = await resolveSource(manifestOrSource);
    const sourceLabel =
      typeof manifestOrSource === 'string' ? manifestOrSource.trim() : undefined;

    return registry.install(manifest, {
      grantedPermissions,
      allowOverwrite: true,
      ...(sourceLabel ? { source: sourceLabel } : {}),
    });
  }

  async function updateExtension(
    id: string,
    nextManifest: DesktopExtensionManifest | string,
    updateOptions: UpdateExtensionOptions = {},
  ): Promise<InstalledExtensionRecord> {
    const existing = registry.getById(id);
    if (!existing) {
      throw new Error(`Extension "${id}" is not installed.`);
    }

    const resolved = await resolveSource(nextManifest);
    if (resolved.id !== id) {
      throw new Error(
        `Update manifest id "${resolved.id}" does not match installed extension "${id}".`,
      );
    }

    const drift = classifyTripletDrift(existing.manifest.version, resolved.version);
    if (drift === 'abi-breaking' && !updateOptions.allowAbiBreaking) {
      throw new Error(
        `Refusing ABI-breaking update for "${id}" (${existing.manifest.version} -> ${resolved.version}) without allowAbiBreaking: true.`,
      );
    }

    const sourceLabel =
      typeof nextManifest === 'string' ? nextManifest.trim() : existing.source;

    return registry.install(resolved, {
      allowOverwrite: true,
      enabled: existing.enabled,
      ...(updateOptions.grantedPermissions
        ? { grantedPermissions: updateOptions.grantedPermissions }
        : {}),
      ...(sourceLabel ? { source: sourceLabel } : {}),
    });
  }

  function uninstallExtension(id: string): boolean {
    return registry.uninstall(id);
  }

  return {
    resolveSource,
    previewInstall,
    installWithConsent,
    updateExtension,
    uninstallExtension,
  };
}
