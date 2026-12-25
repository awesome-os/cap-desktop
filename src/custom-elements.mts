/**
 * @file src/custom-elements.mts
 * @description Portable, zero-dependency, standard-shaped `CustomElementRegistry`
 * for `cap-desktop`.
 *
 * Works identically in Node.js, Web Workers, `cap-b8g-wasi-web`, and browsers
 * without requiring a global DOM. Optionally mirrors registrations into a real
 * browser `globalThis.customElements` target when provided.
 *
 * Zero `node:*` imports, zero npm dependencies, erasableSyntaxOnly TypeScript (.mts).
 */
import {
  DESKTOP_UI_ELEMENTS,
  UI_ELEMENT_REGISTRY,
  type DesktopUiElementName,
  type UiElementUrn,
  type UiRenderBackend,
} from './ui-kit.mts';

export interface OsmiumCustomElementInstance {
  connectedCallback?(): void;
  disconnectedCallback?(): void;
  adoptedCallback?(): void;
  attributeChangedCallback?(
    name: string,
    oldValue: string | null,
    newValue: string | null,
  ): void;
}

export interface OsmiumCustomElementConstructor {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  new (...args: any[]): OsmiumCustomElementInstance;
  readonly urn?: UiElementUrn;
  readonly elementId?: string;
  readonly elementName?: DesktopUiElementName | string;
  readonly tagName?: string;
  readonly renderBackends?: readonly UiRenderBackend[];
  readonly themeTokens?: readonly string[];
  readonly observedAttributes?: readonly string[];
}

export interface OsmiumElementDefineOptions {
  readonly extends?: string;
  readonly urn?: UiElementUrn;
  readonly id?: string;
  readonly renderBackends?: readonly UiRenderBackend[];
  readonly themeTokens?: readonly string[];
}

export interface OsmiumCustomElementRecord {
  readonly tagName: string;
  readonly constructor: OsmiumCustomElementConstructor;
  readonly urn?: UiElementUrn;
  readonly id?: string;
  readonly extends?: string;
  readonly renderBackends: readonly UiRenderBackend[];
  readonly themeTokens: readonly string[];
}

export interface OsmiumCustomElementManifestEntry {
  readonly tagName: string;
  readonly urn?: UiElementUrn;
  readonly id?: string;
  readonly extends?: string;
  readonly renderBackends: readonly UiRenderBackend[];
  readonly themeTokens: readonly string[];
}

export interface OsmiumCustomElementManifest {
  readonly version: 1;
  readonly count: number;
  readonly elements: readonly OsmiumCustomElementManifestEntry[];
}

/**
 * Minimal subset of the browser `CustomElementRegistry` interface used as an
 * optional mirror target by `registerUnifiedDesktopElements`.
 */
export interface NativeCustomElementRegistryTarget {
  define(
    name: string,
    constructor: CustomElementConstructor | OsmiumCustomElementConstructor,
    options?: ElementDefinitionOptions,
  ): void;
  get(name: string): unknown;
}

/**
 * Standard-shaped `CustomElementRegistry` extended with URN indexing and
 * serializable manifest export.
 */
export interface OsmiumCustomElementRegistry {
  define(
    name: string,
    constructor: OsmiumCustomElementConstructor,
    options?: OsmiumElementDefineOptions,
  ): void;
  get(name: string): OsmiumCustomElementConstructor | undefined;
  getName(constructor: OsmiumCustomElementConstructor): string | null;
  whenDefined(name: string): Promise<OsmiumCustomElementConstructor>;
  list(): readonly OsmiumCustomElementRecord[];
  getByUrn(urn: UiElementUrn): OsmiumCustomElementRecord | undefined;
  exportManifest(): OsmiumCustomElementManifest;
}

const VALID_CUSTOM_ELEMENT_NAME = /^[a-z][a-z0-9._-]*-[a-z0-9._-]*$/;

function assertValidTagName(name: string): void {
  if (!VALID_CUSTOM_ELEMENT_NAME.test(name)) {
    throw new SyntaxError(
      `Invalid custom element name "${name}": must start with a lowercase letter and contain a hyphen.`,
    );
  }
}

interface Deferred {
  readonly promise: Promise<OsmiumCustomElementConstructor>;
  resolve(value: OsmiumCustomElementConstructor): void;
}

function createDeferred(): Deferred {
  let resolveFn!: (value: OsmiumCustomElementConstructor) => void;
  const promise = new Promise<OsmiumCustomElementConstructor>((resolve) => {
    resolveFn = resolve;
  });
  return { promise, resolve: resolveFn };
}

/**
 * Creates a portable, zero-dependency `OsmiumCustomElementRegistry` instance.
 */
export function createOsmiumCustomElementRegistry(): OsmiumCustomElementRegistry {
  const byName = new Map<string, OsmiumCustomElementRecord>();
  const byCtor = new Map<OsmiumCustomElementConstructor, string>();
  const byUrn = new Map<UiElementUrn, OsmiumCustomElementRecord>();
  const pending = new Map<string, Deferred>();

  function define(
    name: string,
    constructor: OsmiumCustomElementConstructor,
    options?: OsmiumElementDefineOptions,
  ): void {
    assertValidTagName(name);

    const urn = options?.urn ?? constructor.urn;
    const id = options?.id ?? constructor.elementId;
    const renderBackends = [
      ...(options?.renderBackends ?? constructor.renderBackends ?? []),
    ];
    const themeTokens = [
      ...(options?.themeTokens ?? constructor.themeTokens ?? []),
    ];

    const existingByName = byName.get(name);
    if (existingByName) {
      const sameUrn =
        urn !== undefined &&
        existingByName.urn !== undefined &&
        existingByName.urn === urn;
      const sameCtor =
        existingByName.constructor === constructor &&
        existingByName.urn === urn;

      if (sameUrn || sameCtor) {
        return;
      }

      throw new Error(
        `Conflicting custom element definition for tag "${name}": ` +
          `already registered with URN "${existingByName.urn ?? 'none'}", ` +
          `cannot redefine with URN "${urn ?? 'none'}".`,
      );
    }

    if (urn !== undefined) {
      const existingByUrn = byUrn.get(urn);
      if (existingByUrn && existingByUrn.tagName !== name) {
        throw new Error(
          `Conflicting URN "${urn}": already registered for tag "${existingByUrn.tagName}", ` +
            `cannot register for tag "${name}".`,
        );
      }
    }

    const existingTagForCtor = byCtor.get(constructor);
    if (existingTagForCtor && existingTagForCtor !== name) {
      throw new Error(
        `Constructor is already registered as "${existingTagForCtor}", ` +
          `cannot also register as "${name}".`,
      );
    }

    const record: OsmiumCustomElementRecord = {
      tagName: name,
      constructor,
      ...(urn !== undefined ? { urn } : {}),
      ...(id !== undefined ? { id } : {}),
      ...(options?.extends !== undefined ? { extends: options.extends } : {}),
      renderBackends,
      themeTokens,
    };

    byName.set(name, record);
    byCtor.set(constructor, name);
    if (urn !== undefined) {
      byUrn.set(urn, record);
    }

    const deferred = pending.get(name);
    if (deferred) {
      pending.delete(name);
      deferred.resolve(constructor);
    }
  }

  function get(name: string): OsmiumCustomElementConstructor | undefined {
    return byName.get(name)?.constructor;
  }

  function getName(constructor: OsmiumCustomElementConstructor): string | null {
    return byCtor.get(constructor) ?? null;
  }

  function whenDefined(name: string): Promise<OsmiumCustomElementConstructor> {
    assertValidTagName(name);
    const existing = byName.get(name);
    if (existing) {
      return Promise.resolve(existing.constructor);
    }
    let deferred = pending.get(name);
    if (!deferred) {
      deferred = createDeferred();
      pending.set(name, deferred);
    }
    return deferred.promise;
  }

  function list(): readonly OsmiumCustomElementRecord[] {
    return Array.from(byName.values());
  }

  function getByUrn(urn: UiElementUrn): OsmiumCustomElementRecord | undefined {
    return byUrn.get(urn);
  }

  function exportManifest(): OsmiumCustomElementManifest {
    const elements: OsmiumCustomElementManifestEntry[] = Array.from(
      byName.values(),
      (record) => ({
        tagName: record.tagName,
        ...(record.urn !== undefined ? { urn: record.urn } : {}),
        ...(record.id !== undefined ? { id: record.id } : {}),
        ...(record.extends !== undefined ? { extends: record.extends } : {}),
        renderBackends: [...record.renderBackends],
        themeTokens: [...record.themeTokens],
      }),
    );
    return {
      version: 1,
      count: elements.length,
      elements,
    };
  }

  return {
    define,
    get,
    getName,
    whenDefined,
    list,
    getByUrn,
    exportManifest,
  };
}

class HeadlessOsmiumElement implements OsmiumCustomElementInstance {
  connectedCallback(): void {}
  disconnectedCallback(): void {}
  attributeChangedCallback(
    _name: string,
    _oldValue: string | null,
    _newValue: string | null,
  ): void {}
}

function resolveBaseElementClass(): OsmiumCustomElementConstructor {
  const maybeHtmlElement = (
    globalThis as { HTMLElement?: OsmiumCustomElementConstructor }
  ).HTMLElement;
  return typeof maybeHtmlElement === 'function'
    ? maybeHtmlElement
    : HeadlessOsmiumElement;
}

/**
 * Registers all 20 `UI_ELEMENT_REGISTRY` entries (`osmium-desktop-root`,
 * `osmium-topbar`, `osmium-dock`, etc.) into the portable `registry`, and
 * optionally mirrors them into a real browser `globalThis.customElements`
 * target when provided.
 */
export function registerUnifiedDesktopElements(
  registry: OsmiumCustomElementRegistry,
  target?: NativeCustomElementRegistryTarget,
): readonly string[] {
  const BaseElement = resolveBaseElementClass();
  const registeredTags: string[] = [];

  for (const name of DESKTOP_UI_ELEMENTS) {
    const entry = UI_ELEMENT_REGISTRY[name];
    const observedAttributes =
      name === 'DesktopRoot' ? (['mode', 'kiosk-app'] as const) : ([] as const);

    const existing = registry.getByUrn(entry.urn);
    let ctor: OsmiumCustomElementConstructor;

    if (existing && existing.tagName === entry.tagName) {
      ctor = existing.constructor;
    } else {
      ctor = class extends BaseElement {
        static readonly urn: UiElementUrn = entry.urn;
        static readonly elementId: string = entry.id;
        static readonly elementName: DesktopUiElementName = name;
        static readonly tagName: string = entry.tagName;
        static readonly renderBackends: readonly UiRenderBackend[] =
          entry.renderBackends;
        static readonly themeTokens: readonly string[] = entry.themeTokens;
        static readonly observedAttributes: readonly string[] =
          observedAttributes;
      };
    }

    registry.define(entry.tagName, ctor, {
      urn: entry.urn,
      id: entry.id,
      renderBackends: entry.renderBackends,
      themeTokens: entry.themeTokens,
    });

    if (target && target !== registry && !target.get(entry.tagName)) {
      target.define(entry.tagName, ctor);
    }

    registeredTags.push(entry.tagName);
  }

  return registeredTags;
}
