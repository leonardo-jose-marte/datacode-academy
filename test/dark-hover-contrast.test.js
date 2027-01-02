import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const styles = readFileSync(fileURLToPath(new URL('../src/styles/global.css', import.meta.url)), 'utf8');
const normalizedStyles = styles.replace(/\s+/g, ' ');

function contrastRatio(foreground, background) {
  const luminance = (hex) => {
    const channels = hex.match(/[\da-f]{2}/gi).map((value) => parseInt(value, 16) / 255);
    const [red, green, blue] = channels.map((channel) => (
      channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    ));

    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
  };

  const values = [luminance(foreground), luminance(background)].sort((first, second) => second - first);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

function ruleFor(selector) {
  const rules = normalizedStyles.matchAll(/([^{}]+)\{([^{}]*)\}/g);
  const match = [...rules].find(([, selectors]) => selectors.split(',').some((item) => item.trim() === selector));
  return match?.[2] ?? '';
}

function colorToken(name) {
  return styles.match(new RegExp(`${name}:\\s*(#[\\da-f]{6})`, 'i'))?.[1];
}

test('los textos oscuros de los estados hover lima mantienen contraste WCAG AA', () => {
  const foreground = styles.match(/--brand-lime-ink:\s*(#[\da-f]{6})/i)?.[1];
  const background = styles.match(/--brand-lime:\s*(#[\da-f]{6})/i)?.[1];

  assert.ok(foreground);
  assert.ok(background);
  assert.ok(contrastRatio(foreground, background) >= 4.5, 'el texto negro debe alcanzar 4.5:1 sobre lima');

  for (const selector of [
    "[data-theme='dark'] .site-nav__menu a:hover",
    "[data-theme='dark'] .course-sidebar__overview:hover",
    "[data-theme='dark'] .course-sidebar__overview--current",
    "[data-theme='dark'] .playground-nav a:hover",
    "[data-theme='dark'] .playground-nav a:hover span",
    "[data-theme='dark'] .home-playground__links a:hover",
    "[data-theme='dark'] .home-playground__links a:hover .home-playground__link-description",
    "[data-theme='dark'] .home-playground__links a:hover .home-playground__link-arrow",
  ]) {
    assert.match(ruleFor(selector), /color:\s*var\(--brand-lime-ink\)/, `${selector} debe usar texto negro sobre lima`);
  }

  assert.equal(colorToken('--brand-lime-ink')?.toLowerCase(), foreground.toLowerCase());
  assert.equal(colorToken('--brand-lime')?.toLowerCase(), background.toLowerCase());
});

test('el hover curricular conserva texto claro sobre tintes oscuros de tecnología', () => {
  const technologyColors = ['#3776ab', '#e34f26', '#f7df1e', '#217346', '#f2c811', '#0078d4', '#ff3621', '#7e3bed'];
  const darkSurface = '#171717';
  const mixIntoDarkSurface = (color) => {
    const channels = color.match(/[\da-f]{2}/gi).map((value) => parseInt(value, 16));
    const surfaceChannels = darkSurface.match(/[\da-f]{2}/gi).map((value) => parseInt(value, 16));
    const mixed = channels.map((channel, index) => Math.round(channel * 0.12 + surfaceChannels[index] * 0.88));
    return `#${mixed.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
  };

  const technologyHover = ruleFor('.course-reading-layout[class*="course-reading-layout--technology-"] .course-sidebar__overview:hover');
  assert.match(technologyHover, /background:\s*color-mix\(in srgb, var\(--technology-color, var\(--orange\)\) 12%, var\(--surface\)\)/);
  assert.match(technologyHover, /color-mix/);
  assert.ok(technologyColors.every((color) => contrastRatio('#ffffff', mixIntoDarkSurface(color)) >= 4.5));
  assert.match(
    ruleFor("[data-theme='dark'] .course-sidebar__overview:hover"),
    /color:\s*var\(--brand-lime-ink\)/,
  );
});