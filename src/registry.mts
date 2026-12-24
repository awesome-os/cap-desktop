/**
 * @file src/registry.mts
 * @description Dynamic Extension-Point & Slot Registry for `cap-desktop`.
 *
 * Supports install / enable / disable / uninstall lifecycle, deterministic
 * slot ordering, pluggable persistence adapters (in-memory, localStorage, or
 * Node JSON), change subscriptions for hot-reload, and standalone/kiosk app
 * resolution.
 *
 * Implements awesome-os/cap-desktop#3.
 * Zero npm dependencies, erasableSyntaxOnly TypeScript (.mts).
 */
import {
  validateDesktopExtensionManifest,
  type DesktopExtensionManifest,
  type DesktopPermission,
  type DesktopSlot,
  type ExtensionKind,
  type ExtensionSlotContribution,
} from './manifest.mts';

export interface InstalledExtensionRecord {
  readonly manifest: DesktopExtensionManifest;
  readonly enabled: boolean;
  readonly installedAt: string;
  readonly source?: string;
}

export interface ExtensionFilter {
  readonly kind?: ExtensionKind;
  readonly enabledOnly?: boolean;
  readonly slot?: DesktopSlot;
}

export interface ResolvedSlotItem {
  readonly extensionId: string;
  readonly extensionName: string;
  readonly icon: string;
  readonly label: string;
  readonly priority: number;
  readonly target: string;
  readonly contribution: ExtensionSlotContribution;
  readonly manifest: DesktopExtensionManifest;
}

export interface RegistryStorageAdapter {
  load(): readonly InstalledExtensionRecord[] | null;
  save(records: readonly InstalledExtensionRecord[]): void;
}

export interface InstallOptions {
  readonly enabled?: boolean;
  readonly source?: string;
  readonly allowOverwrite?: boolean;
  readonly grantedPermissions?: readonly DesktopPermission[];
}

export interface RegistryChangeEvent {
  readonly type: 'install' | 'uninstall' | 'enable' | 'disable' | 'clear';
  readonly extensionId?: string;
}

export type RegistryListener = (event: RegistryChangeEvent) => void;

export interface DesktopExtensionRegistry {
  install(manifest: unknown, options?: InstallOptions): InstalledExtensionRecord;
  uninstall(id: string): boolean;
  enable(id: string): InstalledExtensionRecord;
  disable(id: string): InstalledExtensionRecord;
  getById(id: string): InstalledExtensionRecord | undefined;
  list(filter?: ExtensionFilter): readonly InstalledExtensionRecord[];
  getSlotItems(slot: DesktopSlot): readonly ResolvedSlotItem[];
  resolveKioskApp(appId?: string): InstalledExtensionRecord | undefined;
  subscribe(listener: RegistryListener): () => void;
  exportSnapshot(): readonly InstalledExtensionRecord[];
}

export function createMemoryStorageAdapter(
  initial: readonly InstalledExtensionRecord[] = [],
): RegistryStorageAdapter {
  let state: InstalledExtensionRecord[] = [...initial];
  return {
    load: () => state.map((r) => ({ ...r })),
    save: (records) => {
      state = records.map((r) => ({ ...r }));
    },
  };
}

export function createDesktopExtensionRegistry(
  options: {
    readonly storage?: RegistryStorageAdapter;
    readonly seed?: readonly DesktopExtensionManifest[];
  } = {},
): DesktopExtensionRegistry {
  const storage = options.storage ?? createMemoryStorageAdapter();
  const records = new Map<string, InstalledExtensionRecord>();
  const listeners = new Set<RegistryListener>();

  const loaded = storage.load();
  if (loaded) {
    for (const rec of loaded) {
      records.set(rec.manifest.id, rec);
    }
  }

  function persist(): void {
    storage.save([...records.values()]);
  }

  function emit(event: RegistryChangeEvent): void {
    for (const listener of listeners) {
      listener(event);
    }
  }

  function install(
    input: unknown,
    installOpts: InstallOptions = {},
  ): InstalledExtensionRecord {
    const result = validateDesktopExtensionManifest(input);
    if (!result.ok || !result.manifest) {
      const summary = result.errors
        .map((e) => `${e.field}: ${e.message}`)
        .join('; ');
      throw new Error(`Invalid desktop extension manifest: ${summary}`);
    }

    const manifest = result.manifest;

    if (records.has(manifest.id) && !installOpts.allowOverwrite) {
      throw new Error(`Extension "${manifest.id}" is already installed.`);
    }

    if (installOpts.grantedPermissions) {
      const allowed = new Set<DesktopPermission>(installOpts.grantedPermissions);
      const denied = manifest.permissions.filter((p) => !allowed.has(p));
      if (denied.length > 0) {
        throw new Error(
          `Extension "${manifest.id}" requested ungranted permission(s): ${denied.join(', ')}.`,
        );
      }
    }

    const record: InstalledExtensionRecord = {
      manifest,
      enabled: installOpts.enabled ?? true,
      installedAt: new Date().toISOString(),
      ...(installOpts.source ? { source: installOpts.source } : {}),
    };

    records.set(manifest.id, record);
    persist();
    emit({ type: 'install', extensionId: manifest.id });
    return record;
  }

  function uninstall(id: string): boolean {
    const deleted = records.delete(id);
    if (deleted) {
      persist();
      emit({ type: 'uninstall', extensionId: id });
    }
    return deleted;
  }

  function setEnabled(id: string, enabled: boolean): InstalledExtensionRecord {
    const existing = records.get(id);
    if (!existing) {
      throw new Error(`Extension "${id}" is not installed.`);
    }
    const updated: InstalledExtensionRecord = {
      ...existing,
      enabled,
    };
    records.set(id, updated);
    persist();
    emit({ type: enabled ? 'enable' : 'disable', extensionId: id });
    return updated;
  }

  function getById(id: string): InstalledExtensionRecord | undefined {
    return records.get(id);
  }

  function list(filter: ExtensionFilter = {}): readonly InstalledExtensionRecord[] {
    const out: InstalledExtensionRecord[] = [];
    for (const rec of records.values()) {
      if (filter.enabledOnly && !rec.enabled) continue;
      if (filter.kind && rec.manifest.kind !== filter.kind) continue;
      if (filter.slot && !rec.manifest.slots.some((s) => s.slot === filter.slot)) {
        continue;
      }
      out.push(rec);
    }
    return out.sort((a, b) => a.manifest.id.localeCompare(b.manifest.id));
  }

  function getSlotItems(slot: DesktopSlot): readonly ResolvedSlotItem[] {
    const items: ResolvedSlotItem[] = [];
    for (const rec of records.values()) {
      if (!rec.enabled) continue;
      for (const contribution of rec.manifest.slots) {
        if (contribution.slot !== slot) continue;
        items.push({
          extensionId: rec.manifest.id,
          extensionName: rec.manifest.name,
          icon: contribution.icon ?? rec.manifest.icon,
          label: contribution.label ?? rec.manifest.name,
          priority: contribution.priority ?? 100,
          target: contribution.target ?? rec.manifest.entry,
          contribution,
          manifest: rec.manifest,
        });
      }
    }
    return items.sort((a, b) => {
      if (a.priority !== b.priority) return a.priority - b.priority;
      return a.extensionId.localeCompare(b.extensionId);
    });
  }

  function resolveKioskApp(appId?: string): InstalledExtensionRecord | undefined {
    if (appId) {
      const target = records.get(appId);
      if (
        target &&
        target.enabled &&
        (target.manifest.launchModes.includes('kiosk') ||
          target.manifest.launchModes.includes('standalone'))
      ) {
        return target;
      }
      return undefined;
    }

    const candidates = list({ enabledOnly: true, kind: 'app' }).filter(
      (rec) =>
        rec.manifest.launchModes.includes('kiosk') ||
        rec.manifest.launchModes.includes('standalone'),
    );

    return (
      candidates.find((rec) => rec.manifest.kiosk?.autoStart === true) ??
      candidates[0]
    );
  }

  function subscribe(listener: RegistryListener): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }

  function exportSnapshot(): readonly InstalledExtensionRecord[] {
    return list();
  }

  if (options.seed) {
    for (const manifest of options.seed) {
      if (!records.has(manifest.id)) {
        install(manifest, { source: 'builtin' });
      }
    }
  }

  return {
    install,
    uninstall,
    enable: (id) => setEnabled(id, true),
    disable: (id) => setEnabled(id, false),
    getById,
    list,
    getSlotItems,
    resolveKioskApp,
    subscribe,
    exportSnapshot,
  };
}
