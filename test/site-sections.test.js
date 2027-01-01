import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const sourcePath = (path) => fileURLToPath(new URL(path, import.meta.url));
const siteNav = readFileSync(sourcePath('../src/components/SiteNav.astro'), 'utf8');
const playground = readFileSync(sourcePath('../src/pages/playground/index.astro'), 'utf8');
const homePage = readFileSync(sourcePath('../src/pages/index.astro'), 'utf8');
const courseCatalog = readFileSync(sourcePath('../src/pages/cursos/index.astro'), 'utf8');
const courseCard = readFileSync(sourcePath('../src/components/CourseCard.astro'), 'utf8');
const architectureCourse = readFileSync(sourcePath('../content/courses/arquitecturas-de-datos/course.md'), 'utf8');
const globalStyles = readFileSync(sourcePath('../src/styles/global.css'), 'utf8');
const playgroundSectionsPath = sourcePath('../src/utils/playground-sections.js');
const playgroundSections = existsSync(playgroundSectionsPath) ? readFileSync(playgroundSectionsPath, 'utf8') : '';
const playgroundArtworkPath = sourcePath('../public/branding-identity/playgroung-home.svg');
const playgroundArtwork = existsSync(playgroundArtworkPath) ? readFileSync(playgroundArtworkPath, 'utf8') : '';
const navigation = siteNav.match(/<nav class="site-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? '';

test('la navegación prioriza Home, evita repetir el CTA del hero y conserva el control de tema', () => {
  for (const href of ['/cursos/', '/recursos/', '/codelab/']) {
    assert.ok(siteNav.includes(`href="${href}"`), `Falta el destino ${href} en la navegación`);
  }

  assert.match(navigation, /^\s*<a href="\/">Home<\/a>\s*<a href="\/cursos\/">Cursos<\/a>/);
  assert.doesNotMatch(navigation, /site-nav__cta|Explorar cursos/);
  assert.match(homePage, /Explorar cursos/);
  assert.doesNotMatch(siteNav, /href="\/cursos\/#temas"/);
  assert.match(siteNav, /data-theme-toggle[^>]*role="switch"|role="switch"[^>]*data-theme-toggle/);
  assert.match(siteNav, /aria-label="Modo oscuro"/);
  assert.match(navigation, /<details class="site-nav__dropdown">[\s\S]*?<summary[^>]*>Playground/);
  assert.match(navigation, /playgroundSections\.map/);
  assert.match(navigation, /href=\{`\/playground\/#\$\{section\.slug\}`\}/);
  assert.match(globalStyles, /\.theme-toggle/);
  assert.doesNotMatch(globalStyles, /site-nav__cta/);
  assert.match(globalStyles, /@media \(max-width: 760px\)[\s\S]*?\.site-nav \{[^}]*flex-wrap:\s*wrap/);
  assert.match(globalStyles, /\.theme-toggle \{ margin-left: auto; \}/);
  assert.match(globalStyles, /@media \(max-width: 760px\)/);
  assert.match(globalStyles, /\.site-nav > a,\s*\.site-nav__dropdown > summary \{ display: grid; min-width: 44px; min-height: 44px;/);
});

test('la landing usa header.png y amplía sus contenedores sin cambiar el ancho global', () => {
  assert.match(homePage, /src="\/branding-identity\/header\.png"/);
  assert.match(homePage, /width="1344"\s+height="768"/);
  assert.ok(existsSync(sourcePath('../public/branding-identity/header.png')));
  const mascotRules = [...globalStyles.matchAll(/\.hero-art__mascot\s*\{([^}]+)\}/g)].map(([, rules]) => rules);
  assert.equal(mascotRules.length, 2);
  assert.match(mascotRules[0], /width: min\(100%, 640px\)/);
  assert.match(mascotRules[1], /width: min\(100%, 360px\)/);
  assert.match(globalStyles, /\.home-hero__grid,\s*\.home-courses > \.container,\s*\.home-playground__inner,\s*\.home-method__inner,\s*\.topic-strip__inner\s*\{\s*width: min\(1480px, calc\(100% - 64px\)\);/);
  assert.match(globalStyles, /@media \(max-width: 680px\)[\s\S]*?\.home-hero__grid,\s*\.home-courses > \.container,\s*\.home-playground__inner,\s*\.home-method__inner,\s*\.topic-strip__inner\s*\{\s*width: min\(100% - 32px, 1480px\);/);
});

test('Cursos, Recursos, CodeLab y Playground usan un contenedor ancho con margen móvil', () => {
  const pages = [
    ['../src/pages/cursos/index.astro', /class="container container--wide catalog-hero__inner"/, /class="catalog-content container container--wide"/],
    ['../src/pages/recursos/index.astro', /class="container container--wide section-placeholder__inner"/],
    ['../src/pages/codelab/index.astro', /class="container container--wide section-placeholder__inner"/],
    ['../src/pages/playground/index.astro', /class="container container--wide playground-hero__inner"/, /class="container container--wide playground-nav__inner"/, /class="container container--wide playground-category-list"/],
  ];

  for (const [path, ...expectedClasses] of pages) {
    const page = readFileSync(sourcePath(path), 'utf8');
    for (const expectedClass of expectedClasses) assert.match(page, expectedClass);
  }

  assert.match(globalStyles, /\.container\.container--wide\s*\{\s*width: min\(1480px, calc\(100% - 56px\)\);/);
  assert.match(globalStyles, /@media \(max-width: 680px\)[\s\S]*?\.container\.container--wide\s*\{\s*width: min\(1480px, calc\(100% - 32px\)\);/);
});

test('Home muestra la ilustración y cinco botones enlazados a secciones de Playground', () => {
  const promo = homePage.match(/<section class="home-playground"[\s\S]*?<\/section>/)?.[0] ?? '';
  const featuredPosition = homePage.indexOf('class="home-courses');
  const promoPosition = homePage.indexOf('class="home-playground');
  const methodPosition = homePage.indexOf('class="home-method');

  assert.match(homePage, /import\s+\{\s*playgroundSections\s*\}\s+from\s+'\.\.\/utils\/playground-sections\.js'/);
  assert.ok(featuredPosition < promoPosition && promoPosition < methodPosition);
  assert.match(promo, /src="\/branding-identity\/playgroung-home\.svg"/);
  assert.match(promo, /alt=""/);
  assert.match(promo, /playgroundSections\.map/);
  assert.match(promo, /href=\{`\/playground\/#\$\{section\.slug\}`\}/);
  assert.ok(existsSync(playgroundArtworkPath));

  for (const [slug, label] of [
    ['interactivos', 'Interactivos'],
    ['proyects-labs', 'Proyects_Labs'],
    ['desde-cero', 'Desde_Cero'],
    ['cheat-sheets', 'Cheat_Sheets'],
    ['roadmaps', 'RoadMaps'],
  ]) {
    assert.match(playgroundSections, new RegExp(`slug: '${slug}', label: '${label}'`));
  }
});

test('el desplegable del encabezado reutiliza los cinco destinos anclados de Playground', () => {
  const menu = navigation.match(/<details class="site-nav__dropdown">([\s\S]*?)<\/details>/)?.[1] ?? '';

  assert.match(menu, /<summary[^>]*>Playground/);
  assert.match(menu, /playgroundSections\.map/);
  assert.match(menu, /href=\{`\/playground\/#\$\{section\.slug\}`\}/);
  assert.match(globalStyles, /\.site-nav__dropdown\[open\][\s\S]*?\.site-nav__menu/);
  assert.match(globalStyles, /\.site-nav__dropdown > summary:focus-visible/);
});

test('Playground conserva Ingeniería, Informática y Diseño y añade las cinco secciones vacías', () => {
  const categories = [
    ['ingenieria', 'Ingeniería'],
    ['informatica', 'Informática'],
    ['diseno', 'Diseño'],
  ];
  const sections = [...playground.matchAll(/<section class="playground-category"/g)];
  const headings = [...playground.matchAll(/<h2\b/g)];

  assert.equal(sections.length, categories.length + 1);
  assert.equal(headings.length, categories.length + 1);
  for (const [slug, title] of categories) {
    assert.match(playground, new RegExp(`<a href="#${slug}">`));
    assert.match(playground, new RegExp(`<section[^>]+id="${slug}"[\\s\\S]*?<h2[^>]+>${title}<\\/h2>`));
  }

  assert.match(playground, /playgroundSections\.map/);
  assert.match(playground, /id=\{section\.slug\}/);
  assert.match(playground, /<h2 id=\{`\$\{section\.slug\}-title`\}>\{section\.label\}<\/h2>/);
  assert.equal([...playgroundSections.matchAll(/\{ slug: '[^']+', label: '[^']+' \}/g)].length, 5);
  assert.match(playground, /herramientas interactivas propias queda pendiente/i);
  assert.doesNotMatch(playground, /<a\b[^>]+href="https?:|<article\b|tool-card|resource-card/i);
});

test('la ilustración animada del Playground respeta la preferencia de movimiento reducido', () => {
  assert.match(playgroundArtwork, /<svg[^>]+viewBox="0 0 1200 400"/);
  assert.match(playgroundArtwork, /prefers-reduced-motion:\s*reduce/);
  assert.match(playgroundArtwork, /animation:\s*none\s*!important/);
});

test('Recursos y CodeLab son páginas independientes que solo muestran Coming soon', () => {
  for (const [route, heading] of [['recursos', 'Recursos'], ['codelab', 'CodeLab']]) {
    const page = readFileSync(sourcePath(`../src/pages/${route}/index.astro`), 'utf8');

    assert.match(page, /import ComingSoon from/);
    assert.match(page, new RegExp(`<h1[^>]*>${heading}<\\/h1>`));
    assert.match(page, /<ComingSoon\s*\/>/);
    assert.doesNotMatch(page, /tool-card|resource-card|course-card/i);
  }
});

test('la landing solicita tarjetas destacadas y la variante conserva icono y título solamente', () => {
  assert.match(homePage, /<CourseCard[\s\S]*?variant="featured"\s*\/>/);
  assert.doesNotMatch(homePage, /displayTitle=/);
  assert.match(courseCatalog, /<CourseCard course=\{course\} \/>/);
  assert.match(courseCard, /variant = 'full'/);
  assert.match(courseCard, /const isFeatured = variant === 'featured'/);
  assert.match(courseCard, /\{!isFeatured && <div class="course-card__eyebrow"/);
  assert.match(courseCard, /\{!isFeatured && <p>\{description\}<\/p>\}/);
  assert.match(courseCard, /\{!isFeatured && <div class="course-card__bottom"/);
  assert.match(courseCard, /const cardTitle = displayTitle \?\? course\.data\.title/);
  assert.doesNotMatch(courseCard, /isTitleOnly|course-card--title-only/);
  assert.doesNotMatch(globalStyles, /course-card--title-only/);
  assert.match(globalStyles, /\.course-card__art::before/);
  assert.match(globalStyles, /\.course-card__art::before \{[^}]*z-index: 0; inset: 0/);
  assert.match(globalStyles, /\.catalog-content \.course-card__art-icon \{[^}]*z-index: 1/);
  assert.match(globalStyles, /\.home-courses \.course-card__body--featured h3 \{[^}]*var\(--technology-accent/);
  assert.match(globalStyles, /\.home-courses \.course-card__art-icon \{[^}]*left: 50%;[^}]*transform: translate\(-50%, -50%\)/);
  assert.match(globalStyles, /\.home-courses \.course-card__body--featured h3 \{[^}]*border: 2px solid var\(--technology-color/);
  assert.match(globalStyles, /\.home-courses \.course-card__body--featured h3 \{[^}]*box-shadow: 3px 3px 0 var\(--technology-color/);
});

test('Home selecciona Excel, Bases de datos y SQL, Power BI y Python en ese orden', () => {
  assert.match(homePage, /getFeaturedCourses\(courses, homeFeaturedCourseSlugs\)/);
});

test('los cinco heroes principales conservan marco lateral y separación responsive', () => {
  assert.match(globalStyles, /\.home-hero,\s*\.catalog-hero,\s*\.playground-hero,\s*\.section-placeholder\s*\{[^}]*width:\s*min\(1512px, calc\(100% - 48px\)\);[^}]*margin:\s*24px auto;[^}]*border:\s*var\(--border\);[^}]*box-shadow:\s*var\(--shadow\)/);
  assert.match(globalStyles, /\.home-hero__grid,\s*\.catalog-hero \.catalog-hero__inner,\s*\.playground-hero \.playground-hero__inner,\s*\.section-placeholder \.section-placeholder__inner\s*\{[^}]*width:\s*100%;[^}]*padding-inline:\s*16px/);
  assert.match(globalStyles, /@media \(max-width: 680px\)[\s\S]*?\.home-hero,\s*\.catalog-hero,\s*\.playground-hero,\s*\.section-placeholder\s*\{[^}]*width:\s*calc\(100% - 24px\);[^}]*margin-block:\s*12px/);
  assert.match(globalStyles, /@media \(max-width: 680px\)[\s\S]*?\.home-hero__grid,\s*\.catalog-hero \.catalog-hero__inner,\s*\.playground-hero \.playground-hero__inner,\s*\.section-placeholder \.section-placeholder__inner\s*\{[^}]*padding-inline:\s*12px/);
});

test('las superficies opacas quedan en los heroes y paneles enmarcados, no en el body de lectura', () => {
  assert.match(globalStyles, /\.home-hero,\s*\.catalog-hero\s*\{[^}]*position:\s*relative;[^}]*z-index:\s*1;[^}]*background:\s*var\(--paper\)/);
  assert.match(globalStyles, /\.section-placeholder\s*\{[^}]*background:\s*var\(--paper\)/);
  assert.match(globalStyles, /\.catalog-hero, \.course-hero, \.lesson-hero\s*\{[^}]*background:\s*var\(--surface\)/);
  assert.match(globalStyles, /body::before\s*\{[^}]*z-index:\s*0/);
  assert.match(globalStyles, /\.site-header,\s*main#contenido,\s*\.site-footer\s*\{[^}]*z-index:\s*1/);
  assert.doesNotMatch(globalStyles, /\.course-reader-content\s*\{[^}]*background:/);
  assert.match(globalStyles, /\.course-reader-sidebar\s*\{[^}]*background:\s*var\(--surface\)/);
  assert.doesNotMatch(globalStyles, /\.page-contents-aside\s*\{[^}]*background:/);
  assert.doesNotMatch(globalStyles, /\.course-reading-body\s*\{[^}]*background:/);
  assert.match(globalStyles, /\.course-reading-layout\[class\*="course-reading-layout--technology-"\]\s+\.course-reading-header\s*\{[^}]*background:\s*var\(--surface\)/);
  assert.match(globalStyles, /\.course-card\s*\{[^}]*background:\s*var\(--surface\)/);
  assert.match(globalStyles, /--surface:\s*#ffffff/);
  assert.match(globalStyles, /\[data-theme='dark'\]\s*\{[^}]*--surface:\s*#171717/);
});

test('Arquitecturas de Datos conserva su título canónico y tarjeta completa en Cursos', () => {
  assert.match(architectureCourse, /^title: "Fundamentos de Arquitectura de Datos desde Cero"$/m);
  assert.doesNotMatch(homePage, /arquitecturas-de-datos|Fundamentos de Arquitectura de Datos/);
  assert.match(courseCatalog, /<CourseCard course=\{course\} \/>/);
  assert.match(courseCard, /\{!isFeatured && <div class="course-card__eyebrow"><span>\{category\}<\/span><span class="course-card__level">\{level\}<\/span><\/div>\}/);
  assert.match(courseCard, /\{!isFeatured && <p>\{description\}<\/p>\}/);
  assert.match(courseCard, /\{!isFeatured && <div class="course-card__bottom"><span>\{duration\}<\/span>/);
});
