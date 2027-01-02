import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const globalStyles = readFileSync(fileURLToPath(new URL('../src/styles/global.css', import.meta.url)), 'utf8');

test('todos los títulos principales se muestran en mayúsculas sin transformar los títulos secundarios', () => {
  assert.match(globalStyles, /(?:^|\n)h1\s*\{\s*text-transform:\s*uppercase;\s*\}/);
  assert.doesNotMatch(globalStyles, /(?:^|\n)h2\s*\{[^}]*text-transform:\s*uppercase;/);
});