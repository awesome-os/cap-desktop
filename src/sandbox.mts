/**
 * @file src/sandbox.mts
 * @description Capability-gated App & Plugin Host (SectiumSurface + Wasm + IPC)
 * for `cap-desktop`.
 *
 * Implements awesome-os/cap-desktop#5.
 * Zero npm dependencies, erasableSyntaxOnly TypeScript (.mts).
 */
import type {
  DesktopExtensionManifest,
  DesktopPermission,
  ExtensionRuntime,
  LaunchMode,
} from './manifest.mts';

const SUPPORTED_RUNTIMES: readonly ExtensionRuntime[] = [
  'inline',
  'sectium-surface',
  'wasm-worker',
  'iframe-sandbox',
];

/**
 * Thrown/rejected whenever an extension invokes a capability bridge method
 * whose permission is not declared in `manifest.permissions`.
 */
export class PermissionDeniedError extends Error {
  readonly extensionId: string;
  readonly permission: DesktopPermission;

  constructor(extensionId: string, permission: DesktopPermission) {
    super(
      `Extension "${extensionId}" does not have permission "${permission}".`,
    );
    this.name = 'PermissionDeniedError';
    this.extensionId = extensionId;
    this.permission = permission;
  }
}

/**
 * Thrown/rejected when a capability bridge method is invoked after its
 * extension instance has been unmounted.
 */
export class ExtensionUnmountedError extends Error {
  readonly extensionId: string;

  constructor(extensionId: string) {
    super(
      `Extension "${extensionId}" has been unmounted and its capability bridge is disposed.`,
    );
    this.name = 'ExtensionUnmountedError';
    this.extensionId = extensionId;
  }
}

export interface FsCapabilityHandlers {
  readFile(path: string): Promise<string> | string;
  writeFile(path: string, content: string): Promise<void> | void;
}

export interface NetCapabilityHandlers {
  fetch(url: string, init?: RequestInit): Promise<Response>;
}

export interface NotificationsCapabilityHandlers {
  notify(title: string, body?: string): Promise<void> | void;
}

export interface ClipboardCapabilityHandlers {
  readText(): Promise<string> | string;
  writeText(text: string): Promise<void> | void;
}

export interface WindowOpenOptions {
  readonly title: string;
  readonly width?: number;
  readonly height?: number;
}

export interface WindowsCapabilityHandlers {
  open(options: WindowOpenOptions): Promise<string> | string;
  close(windowId: string): Promise<void> | void;
}

export interface TrayItemOptions {
  readonly label: string;
  readonly icon?: string;
}

export interface TrayCapabilityHandlers {
  setItem(item: TrayItemOptions): Promise<void> | void;
  clear(): Promise<void> | void;
}

export interface ThemeCapabilityHandlers {
  get(): Promise<string> | string;
  set(themeId: string): Promise<void> | void;
}

export interface StorageCapabilityHandlers {
  get(key: string): Promise<string | null> | string | null;
  set(key: string, value: string): Promise<void> | void;
  delete(key: string): Promise<void> | void;
}

export interface CapabilityHandlers {
  readonly fs?: FsCapabilityHandlers;
  readonly net?: NetCapabilityHandlers;
  readonly notifications?: NotificationsCapabilityHandlers;
  readonly clipboard?: ClipboardCapabilityHandlers;
  readonly windows?: WindowsCapabilityHandlers;
  readonly tray?: TrayCapabilityHandlers;
  readonly theme?: ThemeCapabilityHandlers;
  readonly storage?: StorageCapabilityHandlers;
}

export interface CapabilityBridge {
  readonly fs: {
    readFile(path: string): Promise<string>;
    writeFile(path: string, content: string): Promise<void>;
  };
  readonly net: {
    fetch(url: string, init?: RequestInit): Promise<Response>;
  };
  readonly notifications: {
    notify(title: string, body?: string): Promise<void>;
  };
  readonly clipboard: {
    readText(): Promise<string>;
    writeText(text: string): Promise<void>;
  };
  readonly windows: {
    open(options: WindowOpenOptions): Promise<string>;
    close(windowId: string): Promise<void>;
  };
  readonly tray: {
    setItem(item: TrayItemOptions): Promise<void>;
    clear(): Promise<void>;
  };
  readonly theme: {
    get(): Promise<string>;
    set(themeId: string): Promise<void>;
  };
  readonly storage: {
    get(key: string): Promise<string | null>;
    set(key: string, value: string): Promise<void>;
    delete(key: string): Promise<void>;
  };
}

interface ManagedBridge {
  readonly bridge: CapabilityBridge;
  dispose(): void;
}

function createManagedCapabilityBridge(
  manifest: DesktopExtensionManifest,
  handlers: CapabilityHandlers = {},
): ManagedBridge {
  const granted = new Set<DesktopPermission>(manifest.permissions);
  let activeHandlers: CapabilityHandlers | null = { ...handlers };
  let disposed = false;

  // Isolated in-memory fallback state for safe sandboxed capabilities
  let clipboardBuffer = '';
  let currentTheme = 'default';
  const memoryStorage = new Map<string, string>();
  const openWindows = new Set<string>();
  let windowCounter = 0;

  function assertAllowed(permission: DesktopPermission): CapabilityHandlers {
    if (disposed || activeHandlers === null) {
      throw new ExtensionUnmountedError(manifest.id);
    }
    if (!granted.has(permission)) {
      throw new PermissionDeniedError(manifest.id, permission);
    }
    return activeHandlers;
  }

  function missingHandlerError(permission: DesktopPermission): Error {
    return new Error(
      `No host handler registered for capability "${permission}" on extension "${manifest.id}".`,
    );
  }

  const bridge: CapabilityBridge = {
    fs: {
      async readFile(path) {
        const h = assertAllowed('fs');
        if (!h.fs) throw missingHandlerError('fs');
        return await h.fs.readFile(path);
      },
      async writeFile(path, content) {
        const h = assertAllowed('fs');
        if (!h.fs) throw missingHandlerError('fs');
        await h.fs.writeFile(path, content);
      },
    },
    net: {
      async fetch(url, init) {
        const h = assertAllowed('net');
        if (!h.net) throw missingHandlerError('net');
        return await h.net.fetch(url, init);
      },
    },
    notifications: {
      async notify(title, body) {
        const h = assertAllowed('notifications');
        if (h.notifications) {
          await h.notifications.notify(title, body);
        }
      },
    },
    clipboard: {
      async readText() {
        const h = assertAllowed('clipboard');
        if (h.clipboard) {
          return await h.clipboard.readText();
        }
        return clipboardBuffer;
      },
      async writeText(text) {
        const h = assertAllowed('clipboard');
        if (h.clipboard) {
          await h.clipboard.writeText(text);
          return;
        }
        clipboardBuffer = text;
      },
    },
    windows: {
      async open(options) {
        const h = assertAllowed('windows');
        if (h.windows) {
          return await h.windows.open(options);
        }
        windowCounter += 1;
        const winId = `${manifest.id}:win-${windowCounter}`;
        openWindows.add(winId);
        return winId;
      },
      async close(windowId) {
        const h = assertAllowed('windows');
        if (h.windows) {
          await h.windows.close(windowId);
          return;
        }
        openWindows.delete(windowId);
      },
    },
    tray: {
      async setItem(item) {
        const h = assertAllowed('tray');
        if (h.tray) {
          await h.tray.setItem(item);
        }
      },
      async clear() {
        const h = assertAllowed('tray');
        if (h.tray) {
          await h.tray.clear();
        }
      },
    },
    theme: {
      async get() {
        const h = assertAllowed('theme');
        if (h.theme) {
          return await h.theme.get();
        }
        return currentTheme;
      },
      async set(themeId) {
        const h = assertAllowed('theme');
        if (h.theme) {
          await h.theme.set(themeId);
          return;
        }
        currentTheme = themeId;
      },
    },
    storage: {
      async get(key) {
        const h = assertAllowed('storage');
        if (h.storage) {
          return await h.storage.get(key);
        }
        return memoryStorage.has(key) ? (memoryStorage.get(key) ?? null) : null;
      },
      async set(key, value) {
        const h = assertAllowed('storage');
        if (h.storage) {
          await h.storage.set(key, value);
          return;
        }
        memoryStorage.set(key, value);
      },
      async delete(key) {
        const h = assertAllowed('storage');
        if (h.storage) {
          await h.storage.delete(key);
          return;
        }
        memoryStorage.delete(key);
      },
    },
  };

  return {
    bridge,
    dispose() {
      disposed = true;
      activeHandlers = null;
      memoryStorage.clear();
      openWindows.clear();
      clipboardBuffer = '';
    },
  };
}

/**
 * Creates a capability-gated async bridge for an extension manifest.
 * Every method checks `manifest.permissions` and rejects with
 * `PermissionDeniedError` if the required permission is not granted.
 */
export function createCapabilityBridge(
  manifest: DesktopExtensionManifest,
  handlers: CapabilityHandlers = {},
): CapabilityBridge {
  return createManagedCapabilityBridge(manifest, handlers).bridge;
}

export interface ExtensionHostOptions {
  readonly defaultHandlers?: CapabilityHandlers;
  readonly onMount?: (instance: ExtensionInstance) => void;
  readonly onUnmount?: (instanceId: string) => void;
}

export interface MountOptions {
  readonly launchMode?: LaunchMode;
  readonly handlers?: CapabilityHandlers;
}

export interface ExtensionInstance {
  readonly id: string;
  readonly extensionId: string;
  readonly runtime: ExtensionRuntime;
  readonly launchMode: LaunchMode;
  readonly kioskMode: boolean;
  readonly hideChrome: boolean;
  readonly bridge: CapabilityBridge;
  unmount(): void;
  isMounted(): boolean;
}

export interface ExtensionHost {
  mount(
    manifest: DesktopExtensionManifest,
    options?: MountOptions,
  ): ExtensionInstance;
  unmount(instanceId: string): boolean;
  unmountAll(): void;
  listMounted(): readonly ExtensionInstance[];
}

/**
 * Creates a sandboxed host for mounting and tearing down desktop extensions
 * across `inline`, `sectium-surface`, `wasm-worker`, and `iframe-sandbox` runtimes.
 */
export function createExtensionHost(
  hostOptions: ExtensionHostOptions = {},
): ExtensionHost {
  const mounted = new Map<
    string,
    { instance: ExtensionInstance; dispose: () => void }
  >();
  let seq = 0;

  function unmount(instanceId: string): boolean {
    const entry = mounted.get(instanceId);
    if (!entry) return false;
    mounted.delete(instanceId);
    entry.dispose();
    hostOptions.onUnmount?.(instanceId);
    return true;
  }

  function unmountAll(): void {
    const ids = [...mounted.keys()];
    for (const id of ids) {
      unmount(id);
    }
  }

  function listMounted(): readonly ExtensionInstance[] {
    return [...mounted.values()].map((entry) => entry.instance);
  }

  function mount(
    manifest: DesktopExtensionManifest,
    options: MountOptions = {},
  ): ExtensionInstance {
    if (!SUPPORTED_RUNTIMES.includes(manifest.runtime)) {
      throw new Error(
        `Unsupported extension runtime "${String(manifest.runtime)}" for "${manifest.id}".`,
      );
    }

    const launchMode = options.launchMode ?? manifest.launchModes[0];
    if (!launchMode || !manifest.launchModes.includes(launchMode)) {
      throw new Error(
        `Launch mode "${String(launchMode)}" is not declared in launchModes for extension "${manifest.id}".`,
      );
    }

    const kioskMode = launchMode === 'kiosk';
    const hideChrome = kioskMode ? (manifest.kiosk?.hideChrome ?? true) : false;

    const mergedHandlers: CapabilityHandlers = {
      ...hostOptions.defaultHandlers,
      ...options.handlers,
    };

    const managed = createManagedCapabilityBridge(manifest, mergedHandlers);
    seq += 1;
    const instanceId = `${manifest.id}#${seq}`;
    let active = true;

    const instance: ExtensionInstance = {
      id: instanceId,
      extensionId: manifest.id,
      runtime: manifest.runtime,
      launchMode,
      kioskMode,
      hideChrome,
      bridge: managed.bridge,
      unmount: () => {
        unmount(instanceId);
      },
      isMounted: () => active,
    };

    mounted.set(instanceId, {
      instance,
      dispose: () => {
        active = false;
        managed.dispose();
      },
    });

    hostOptions.onMount?.(instance);
    return instance;
  }

  return {
    mount,
    unmount,
    unmountAll,
    listMounted,
  };
}
