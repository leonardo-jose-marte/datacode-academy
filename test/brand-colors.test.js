import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const globalStyles = readFileSync(fileURLToPath(new URL('../src/styles/global.css', import.meta.url)), 'utf8');
const lightTokens = globalStyles.match(/:root\s*\{([^}]+)\}/)?.[1] ?? '';
const darkTokens = globalStyles.match(/\[data-theme='dark'\]\s*\{([^}]+)\}/)?.[1] ?? '';

test('la paleta de marca conecta violeta y lima con roles visibles en ambos temas', () => {
  assert.match(lightTokens, /--brand-violet:\s*#7e3bed/i);
  assert.match(lightTokens, /--brand-lime:\s*#c6ff34/i);
  assert.match(lightTokens, /--lime:\s*var\(--brand-lime\)/);
  assert.doesNotMatch(darkTokens, /--lime:\s*#202020/i);

  assert.match(globalStyles, /\.button--primary\s*\{[^}]*background:\s*var\(--brand-violet\)/);
  assert.match(globalStyles, /\.home-hero h1 span[\s\S]*?color:\s*var\(--brand-lime-ink\);\s*background:\s*var\(--brand-lime\)/);
  assert.match(globalStyles, /\.playground-hero\s*\{[^}]*background:\s*var\(--brand-lime\)/);
});