import assert from 'node:assert/strict';
import { test } from 'node:test';

async function setupCopyControl(writeText) {
  const handlers = {};
  const timers = [];
  let copiedText;
  let appendedButton;
  const code = { textContent: 'print("Hola, mundo")\n' };
  const button = {
    className: '',
    type: '',
    textContent: '',
    setAttribute() {},
    addEventListener(event, handler) {
      handlers[event] = handler;
    },
  };
  const pre = {
    querySelector(selector) {
      return selector === 'code' ? code : null;
    },
    append(element) {
      appendedButton = element;
    },
  };
  const originalGlobals = new Map(['document', 'navigator', 'window'].map((key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));

  Object.defineProperty(globalThis, 'document', {
    configurable: true,
    value: {
      querySelectorAll(selector) {
        return selector === '[data-copy-code] pre' ? [pre] : [];
      },
      createElement(tag) {
        assert.equal(tag, 'button');
        return button;
      },
    },
  });
  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    value: { clipboard: { writeText: async (text) => { copiedText = text; await writeText?.(text); } } },
  });
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: { setTimeout: (callback) => timers.push(callback) },
  });

  const restoreGlobals = () => {
    for (const [key, descriptor] of originalGlobals) {
      if (descriptor) {
        Object.defineProperty(globalThis, key, descriptor);
      } else {
        delete globalThis[key];
      }
    }
  };

  try {
    await import(`../src/scripts/code-copy.js?test=${Math.random()}`);
    return { button, code, handlers, timers, get copiedText() { return copiedText; }, get appendedButton() { return appendedButton; }, restoreGlobals };
  } catch (error) {
    restoreGlobals();
    throw error;
  }
}

test('copies the code block text and confirms the action', async () => {
  const control = await setupCopyControl();

  try {
    await control.handlers.click();

    assert.equal(control.appendedButton, control.button);
    assert.equal(control.copiedText, control.code.textContent);
    assert.equal(control.button.textContent, 'Copiado');
    control.timers[0]();
    assert.equal(control.button.textContent, 'Copiar');
  } finally {
    control.restoreGlobals();
  }
});

test('shows a useful message when clipboard writing fails', async () => {
  const control = await setupCopyControl(() => { throw new Error('Clipboard unavailable'); });

  try {
    await control.handlers.click();

    assert.equal(control.button.textContent, 'No disponible');
    control.timers[0]();
    assert.equal(control.button.textContent, 'Copiar');
  } finally {
    control.restoreGlobals();
  }
});