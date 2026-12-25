import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createOsmiumCustomElementRegistry,
  registerUnifiedDesktopElements,
  type NativeCustomElementRegistryTarget,
} from '../src/custom-elements.mts';
import { DESKTOP_UI_ELEMENTS, UI_ELEMENT_REGISTRY } from '../src/ui-kit.mts';

test('define, get, getName, whenDefined, getByUrn, list, and exportManifest work end-to-end', async () => {
  const registry = createOsmiumCustomElementRegistry();

  class TestWidgetElement {
    connectedCallback(): void {}
  }

  // whenDefined resolves after define is called
  const pending = registry.whenDefined('osmium-test-widget');
  assert.equal(registry.get('osmium-test-widget'), undefined);
  assert.equal(registry.getName(TestWidgetElement), null);

  registry.define('osmium-test-widget', TestWidgetElement, {
    urn: 'urn:b8g:ui:test-widget',
    id: 'test-widget',
    renderBackends: ['dom-css', 'cap-skia'],
    themeTokens: ['--osm-text'],
  });

  const resolvedCtor = await pending;
  assert.equal(resolvedCtor, TestWidgetElement);
  assert.equal(registry.get('osmium-test-widget'), TestWidgetElement);
  assert.equal(registry.getName(TestWidgetElement), 'osmium-test-widget');
  assert.equal(await registry.whenDefined('osmium-test-widget'), TestWidgetElement);

  const byUrn = registry.getByUrn('urn:b8g:ui:test-widget');
  assert.ok(byUrn);
  assert.equal(byUrn.tagName, 'osmium-test-widget');
  assert.equal(byUrn.id, 'test-widget');
  assert.equal(byUrn.constructor, TestWidgetElement);
  assert.deepEqual(byUrn.renderBackends, ['dom-css', 'cap-skia']);
  assert.deepEqual(byUrn.themeTokens, ['--osm-text']);

  assert.equal(registry.list().length, 1);

  const manifest = registry.exportManifest();
  assert.equal(manifest.version, 1);
  assert.equal(manifest.count, 1);
  assert.deepEqual(manifest.elements, [
    {
      tagName: 'osmium-test-widget',
      urn: 'urn:b8g:ui:test-widget',
      id: 'test-widget',
      renderBackends: ['dom-css', 'cap-skia'],
      themeTokens: ['--osm-text'],
    },
  ]);

  // Manifest must be cleanly JSON-serializable
  assert.deepEqual(JSON.parse(JSON.stringify(manifest)), manifest);
});

test('define is idempotent for same URN and throws on conflicting tag or URN', () => {
  const registry = createOsmiumCustomElementRegistry();

  class ElementA {}
  class ElementB {}
  class ElementC {}

  registry.define('osmium-alpha', ElementA, { urn: 'urn:b8g:ui:alpha' });

  // Re-defining same tag with same URN is an idempotent no-op
  assert.doesNotThrow(() => {
    registry.define('osmium-alpha', ElementB, { urn: 'urn:b8g:ui:alpha' });
  });
  assert.equal(registry.get('osmium-alpha'), ElementA);

  // Re-defining same tag with conflicting URN throws
  assert.throws(() => {
    registry.define('osmium-alpha', ElementB, { urn: 'urn:b8g:ui:beta' });
  }, /Conflicting custom element definition/);

  // Re-defining same tag without URN when existing has a URN throws
  assert.throws(() => {
    registry.define('osmium-alpha', ElementC);
  }, /Conflicting custom element definition/);

  // Registering same URN under a different tag throws
  assert.throws(() => {
    registry.define('osmium-alpha-dup', ElementC, { urn: 'urn:b8g:ui:alpha' });
  }, /Conflicting URN/);

  // Reusing same constructor under a different tag throws
  assert.throws(() => {
    registry.define('osmium-alpha-alias', ElementA, { urn: 'urn:b8g:ui:alias' });
  }, /already registered/);
});

test('registerUnifiedDesktopElements registers all 16 UI_ELEMENT_REGISTRY entries and mirrors to optional target', () => {
  const registry = createOsmiumCustomElementRegistry();
  const mirrored = new Map<string, unknown>();
  const mockTarget: NativeCustomElementRegistryTarget = {
    define(name, ctor) {
      if (mirrored.has(name)) {
        throw new Error(`Duplicate target define: ${name}`);
      }
      mirrored.set(name, ctor);
    },
    get(name) {
      return mirrored.get(name);
    },
  };

  const tags = registerUnifiedDesktopElements(registry, mockTarget);
  assert.equal(tags.length, 16);
  assert.equal(registry.list().length, 16);
  assert.equal(mirrored.size, 16);

  for (const name of DESKTOP_UI_ELEMENTS) {
    const entry = UI_ELEMENT_REGISTRY[name];
    const ctor = registry.get(entry.tagName);
    assert.ok(ctor, `Missing registered constructor for ${entry.tagName}`);
    assert.equal(registry.getName(ctor), entry.tagName);
    assert.equal(mirrored.get(entry.tagName), ctor);

    const record = registry.getByUrn(entry.urn);
    assert.ok(record);
    assert.equal(record.tagName, entry.tagName);
    assert.equal(record.id, entry.id);
    assert.deepEqual(record.renderBackends, [...entry.renderBackends]);
    assert.deepEqual(record.themeTokens, [...entry.themeTokens]);
  }

  // Calling again is completely idempotent for both registry and target
  const secondTags = registerUnifiedDesktopElements(registry, mockTarget);
  assert.deepEqual(secondTags, tags);
  assert.equal(registry.list().length, 16);
  assert.equal(mirrored.size, 16);

  const manifest = registry.exportManifest();
  assert.equal(manifest.count, 16);
  assert.equal(manifest.elements.length, 16);
});
