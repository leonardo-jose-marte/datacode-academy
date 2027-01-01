import assert from 'node:assert/strict';
import test from 'node:test';
import { initializeThemeToggle } from '../src/scripts/theme-toggle.js';

function createThemeHarness({ savedTheme = null, prefersDark = false, storageFails = false, includeButton = true } = {}) {
  const root = { dataset: {}, style: {} };
  const attributes = new Map();
  const handlers = {};
  const storage = {
    getItem() {
      if (storageFails) throw new Error('Storage unavailable');
      return savedTheme;
    },
    setItem(key, value) {
      if (storageFails) throw new Error('Storage unavailable');
      savedTheme = value;
    },
  };
  const mediaQuery = {
    matches: prefersDark,
    addEventListener(event, handler) {
      handlers[`media:${event}`] = handler;
    },
  };
  const button = {
    addEventListener(event, handler) {
      handlers[event] = handler;
    },
    setAttribute(name, value) {
      attributes.set(name, value);
    },
  };

  const toggleButton = includeButton ? button : null;
  initializeThemeToggle({ root, button: toggleButton, storage, mediaQuery });

  return {
    attributes,
    button: toggleButton,
    handlers,
    mediaQuery,
    root,
    get savedTheme() { return savedTheme; },
  };
}

test('usa la preferencia del sistema y la sigue hasta que el usuario la cambia', () => {
  const harness = createThemeHarness({ prefersDark: true });

  assert.equal(harness.root.dataset.theme, 'dark');
  assert.equal(harness.attributes.get('aria-checked'), 'true');

  harness.handlers['media:change']({ matches: false });
  assert.equal(harness.root.dataset.theme, 'light');
  assert.equal(harness.attributes.get('aria-checked'), 'false');

  harness.handlers.click();
  assert.equal(harness.root.dataset.theme, 'dark');
  assert.equal(harness.savedTheme, 'dark');

  harness.handlers['media:change']({ matches: false });
  assert.equal(harness.root.dataset.theme, 'dark');
});

test('la preferencia guardada prevalece sobre la del sistema y el control la alterna', () => {
  const harness = createThemeHarness({ savedTheme: 'light', prefersDark: true });

  assert.equal(harness.root.dataset.theme, 'light');
  assert.equal(harness.attributes.get('aria-checked'), 'false');

  harness.handlers.click();
  assert.equal(harness.root.dataset.theme, 'dark');
  assert.equal(harness.savedTheme, 'dark');
  assert.equal(harness.attributes.get('aria-checked'), 'true');
});

test('el control sigue funcionando cuando el almacenamiento no está disponible', () => {
  const harness = createThemeHarness({ prefersDark: true, storageFails: true });

  assert.equal(harness.root.dataset.theme, 'dark');
  assert.doesNotThrow(() => harness.handlers.click());
  assert.equal(harness.root.dataset.theme, 'light');
  assert.equal(harness.attributes.get('aria-checked'), 'false');
});

test('sigue la preferencia del sistema aunque no haya control manual', () => {
  const harness = createThemeHarness({ prefersDark: true, includeButton: false });

  assert.equal(harness.root.dataset.theme, 'dark');
  assert.equal(harness.button, null);

  harness.handlers['media:change']({ matches: false });
  assert.equal(harness.root.dataset.theme, 'light');
});