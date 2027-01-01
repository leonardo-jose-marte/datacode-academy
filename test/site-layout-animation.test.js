import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const sourcePath = (relativePath) => fileURLToPath(new URL(relativePath, import.meta.url));
const layout = readFileSync(sourcePath('../src/layouts/SiteLayout.astro'), 'utf8');
const globalStyles = readFileSync(sourcePath('../src/styles/global.css'), 'utf8');

test('el layout incluye motivos SVG de código, datos y aprendizaje como decoración', () => {
  assert.match(layout, /<div class="layout-ornaments" aria-hidden="true">/);
  assert.match(layout, /<svg class="layout-ornaments__glyph layout-ornaments__glyph--code"[^>]*aria-hidden="true" focusable="false">/);
  assert.match(layout, /<svg class="layout-ornaments__glyph layout-ornaments__glyph--data"[^>]*aria-hidden="true" focusable="false">/);
  assert.match(layout, /<svg class="layout-ornaments__glyph layout-ornaments__glyph--learning"[^>]*aria-hidden="true" focusable="false">/);
  assert.match(globalStyles, /\.layout-ornaments\s*\{[^}]*pointer-events:\s*none/);
});

test('el movimiento SVG es sutil y se desactiva con movimiento reducido', () => {
  assert.match(globalStyles, /\.layout-ornaments__glyph\s*\{[^}]*animation:\s*academy-ornament-float/);
  assert.match(globalStyles, /\.layout-ornaments__line\s*\{[^}]*animation:\s*academy-ornament-flow/);
  assert.match(globalStyles, /\.layout-ornaments__node\s*\{[^}]*animation:\s*academy-ornament-pulse/);
  const reducedMotionBlocks = [...globalStyles.matchAll(/@media \(prefers-reduced-motion: reduce\)\s*\{([\s\S]*?)\n\}/g)].map(([, block]) => block);
  assert.ok(reducedMotionBlocks.some((block) => /\.layout-ornaments__glyph[\s\S]*animation:\s*none\s*!important/.test(block)));
});