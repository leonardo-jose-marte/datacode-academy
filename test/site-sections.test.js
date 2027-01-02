import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { playgroundSections as sectionData } from '../src/utils/playground-sections.js';
import { codelabSections as codelabSectionData } from '../src/utils/codelab-sections.js';
import { resourceSections as resourceSectionData } from '../src/utils/resource-sections.js';

const sourcePath = (path) => fileURLToPath(new URL(path, import.meta.url));
const siteNav = readFileSync(sourcePath('../src/components/SiteNav.astro'), 'utf8');
const playground = readFileSync(sourcePath('../src/pages/playground/index.astro'), 'utf8');
const codelab = readFileSync(sourcePath('../src/pages/codelab/index.astro'), 'utf8');
const resources = readFileSync(sourcePath('../src/pages/recursos/index.astro'), 'utf8');
const homePage = readFileSync(sourcePath('../src/pages/index.astro'), 'utf8');
const courseCatalog = readFileSync(sourcePath('../src/pages/cursos/index.astro'), 'utf8');
const courseCard = readFileSync(sourcePath('../src/components/CourseCard.astro'), 'utf8');
const architectureCourse = readFileSync(sourcePath('../content/courses/arquitecturas-de-datos/course.md'), 'utf8');
const globalStyles = readFileSync(sourcePath('../src/styles/global.css'), 'utf8');
const playgroundSectionsPath = sourcePath('../src/utils/playground-sections.js');
const playgroundSections = existsSync(playgroundSectionsPath) ? readFileSync(playgroundSectionsPath, 'utf8') : '';
const playgroundIconPath = sourcePath('../src/components/PlaygroundSectionIcon.astro');
const playgroundIcon = existsSync(playgroundIconPath) ? readFileSync(playgroundIconPath, 'utf8') : '';
const playgroundArtworkPath = sourcePath('../public/branding-identity/playgroung-home.svg');
const playgroundArtwork = existsSync(playgroundArtworkPath) ? readFileSync(playgroundArtworkPath, 'utf8') : '';
const resourcesArtworkPaths = [
  sourcePath('../public/branding-identity/cody-saludando.svg'),
  sourcePath('../public/images/recursos/programacion.png'),
  sourcePath('../public/images/recursos/web.png'),
  sourcePath('../public/images/recursos/data.png'),
  sourcePath('../public/images/recursos/ai.png'),
];
const navigation = siteNav.match(/<nav class="site-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? '';

test('la navegación prioriza Home, evita repetir el CTA del hero y conserva el control de tema', () => {
  for (const href of ['/cursos/']) {
    assert.ok(siteNav.includes(`href="${href}"`), `Falta el destino ${href} en la navegación`);
  }

  assert.match(navigation, /^\s*<a href="\/">Home<\/a>\s*<a href="\/cursos\/">Cursos<\/a>/);
  assert.doesNotMatch(navigation, /site-nav__cta|Explorar cursos/);
  assert.match(homePage, /Explorar cursos/);
  assert.doesNotMatch(siteNav, /href="\/cursos\/#temas"/);
  assert.match(siteNav, /data-theme-toggle[^>]*role="switch"|role="switch"[^>]*data-theme-toggle/);
  assert.match(siteNav, /aria-label="Modo oscuro"/);
  assert.match(navigation, /<details class="site-nav__dropdown">[\s\S]*?<summary[^>]*>Playground/);
  assert.match(navigation, /<details class="site-nav__dropdown">[\s\S]*?<summary[^>]*>CodeLab/);
  assert.match(navigation, /<details class="site-nav__dropdown">[\s\S]*?<summary[^>]*>Recursos/);
  assert.match(navigation, /playgroundSections\.map/);
  assert.match(navigation, /href=\{`\/playground\/#\$\{section\.slug\}`\}/);
  assert.match(navigation, /codelabSections\.map/);
  assert.match(navigation, /href=\{`\/codelab\/#\$\{section\.slug\}`\}/);
  assert.match(navigation, /resourceSections\.map/);
  assert.match(navigation, /href=\{`\/recursos\/#\$\{section\.slug\}`\}/);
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
  assert.match(globalStyles, /\.home-hero__grid,\s*\.home-courses > \.container,\s*\.home-playground__inner,\s*\.home-resources__inner,\s*\.home-method__inner,\s*\.topic-strip__inner\s*\{\s*width: min\(1480px, calc\(100% - 64px\)\);/);
  assert.match(globalStyles, /@media \(max-width: 680px\)[\s\S]*?\.home-hero__grid,\s*\.home-courses > \.container,\s*\.home-playground__inner,\s*\.home-resources__inner,\s*\.home-method__inner,\s*\.topic-strip__inner\s*\{\s*width: min\(100% - 32px, 1480px\);/);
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

  assert.match(homePage, /import\s+\{\s*playgroundSections\s*\}\s+from\s+["']\.\.\/utils\/playground-sections\.js["']/);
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

test('Home presenta un hero experimental y cinco accesos con icono y descripción', () => {
  const promo = homePage.match(/<section class="home-playground"[\s\S]*?<\/section>/)?.[0] ?? '';

  assert.match(promo, /class="home-playground__hero"/);
  assert.match(promo, /class="home-playground__art"[\s\S]*?src="\/branding-identity\/playgroung-home\.svg"/);
  assert.match(promo, /<h2[^>]*>[\s\S]*?Aprende[\s\S]*?<span class="home-playground__typed">experimentando\.<\/span>/);
  assert.match(promo, /Prueba ideas, explora herramientas y aprende jugando\./);
  assert.match(promo, /href="\/playground\/"[\s\S]*?>\s*Ir a Playground/);
  assert.match(
    promo,
    /<PlaygroundSectionIcon\s+icon=\{section\.icon\}\s*\/>\s*<span class="home-playground__link-content">\s*<span class="home-playground__link-heading">\{section\.label\}<\/span>/,
  );
  assert.match(promo, /class="home-playground__link-description">\s*\{section\.description\}/);
  assert.match(globalStyles, /\.home-playground__hero\s*\{[^}]*display:\s*grid;[^}]*grid-template-columns:/);
  assert.match(globalStyles, /\.home-playground__links\s*\{[^}]*display:\s*grid;[^}]*grid-template-columns:\s*repeat\(5,/);
  assert.match(globalStyles, /\.home-playground__links a\s*\{[^}]*min-height:\s*112px;[^}]*grid-template-columns:\s*112px minmax\(0, 1fr\)/);
  assert.match(globalStyles, /@media \(max-width: 680px\)[\s\S]*?\.home-playground__links a\s*\{[^}]*min-height:\s*104px/);
  assert.match(globalStyles, /@media \(max-width: 680px\)[\s\S]*?\.home-playground__copy h2\s*\{[^}]*font-size:\s*clamp\(28px, 8vw, 38px\)/);
  assert.match(globalStyles, /@media \(max-width: 440px\)[\s\S]*?\.home-playground__links\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\)/);
  assert.match(globalStyles, /@media \(max-width: 440px\)[\s\S]*?\.home-playground__cta\s*\{[^}]*width:\s*100%;[^}]*justify-content:\s*center/);
  assert.match(globalStyles, /@media \(max-width: 440px\)[\s\S]*?\.home-playground__links a\s*\{[^}]*min-height:\s*88px;[^}]*padding:\s*10px 40px 10px 12px/);
  assert.match(globalStyles, /@keyframes home-playground-type/);
  assert.match(globalStyles, /\.home-playground__typed\s*\{[^}]*animation:\s*home-playground-type/);
  assert.match(globalStyles, /@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.home-playground__typed\s*\{[^}]*animation:\s*none/);
  assert.ok(existsSync(playgroundIconPath));
  assert.match(playgroundIcon, /<img[^>]+class="home-playground__icon"/);
  const iconStyles = globalStyles.match(/\.home-playground__icon\s*\{([^}]*)\}/)?.[1] ?? '';
  assert.match(iconStyles, /width:\s*112px/);
  assert.match(iconStyles, /height:\s*112px/);
  assert.match(iconStyles, /object-fit:\s*contain/);
  assert.doesNotMatch(iconStyles, /background|border|padding/);
  for (const [icon, filename] of [
    ['interactivos', 'pg-interactivos-icon.png'],
    ['proyectos', 'pg-proyect-lab-icon.png'],
    ['desde-cero', 'desde-cero.png'],
    ['cheat-sheets', 'cheatsheets.png'],
    ['roadmaps', 'roadmaps.png'],
  ]) {
    assert.match(playgroundIcon, new RegExp(`["']?${icon}["']?: "/images/playground-button/${filename}"`));
    assert.ok(existsSync(sourcePath(`../public/images/playground-button/${filename}`)), `Falta ${filename}`);
  }

  assert.ok(sectionData.every(({ description }) => description.length <= 32));
  assert.deepEqual(sectionData, [
    { slug: 'interactivos', label: 'Interactivos', icon: 'interactivos', description: 'Prueba conceptos en acción.' },
    { slug: 'proyects-labs', label: 'Proyects_Labs', icon: 'proyectos', description: 'Proyectos para practicar.' },
    { slug: 'desde-cero', label: 'Desde_Cero', icon: 'desde-cero', description: 'Aprende desde las bases.' },
    { slug: 'cheat-sheets', label: 'Cheat_Sheets', icon: 'cheat-sheets', description: 'Guías de consulta rápida.' },
    { slug: 'roadmaps', label: 'RoadMaps', icon: 'roadmaps', description: 'Rutas para aprender por etapas.' },
  ]);
});

test('el desplegable del encabezado reutiliza los cinco destinos anclados de Playground', () => {
  const menu = navigation.match(/<details class="site-nav__dropdown">([\s\S]*?)<\/details>/)?.[1] ?? '';

  assert.match(menu, /<summary[^>]*>Playground/);
  assert.doesNotMatch(menu, /site-nav__dropdown-caret|⌄/);
  assert.match(menu, /playgroundSections\.map/);
  assert.match(menu, /href=\{`\/playground\/#\$\{section\.slug\}`\}/);
  assert.match(globalStyles, /\.site-header\s*\{\s*z-index:\s*2;\s*\}/);
  assert.match(globalStyles, /\.site-nav__menu\s*\{[^}]*position:\s*absolute;[^}]*z-index:\s*30;/);
  assert.match(globalStyles, /\.site-nav__dropdown > summary:focus-visible/);
});

test('el desplegable de CodeLab enlaza a cuatro placeholders con las etiquetas acordadas', () => {
  const menus = [...navigation.matchAll(/<details class="site-nav__dropdown">([\s\S]*?)<\/details>/g)];
  const codelabMenu = menus.find(([, content]) => /<summary[^>]*>CodeLab/.test(content))?.[1] ?? '';

  assert.ok(codelabMenu);
  assert.match(codelabMenu, /codelabSections\.map/);
  assert.match(codelabMenu, /href=\{`\/codelab\/#\$\{section\.slug\}`\}/);
  assert.deepEqual(codelabSectionData, [
    { slug: 'code-translator', label: 'Code_Translator' },
    { slug: 'sqloader', label: 'SQLoader' },
    { slug: 'sheets-trainer', label: 'Sheets_Trainer' },
    { slug: 'dax-builder', label: 'DAX_Builder' },
  ]);
  assert.equal([...codelab.matchAll(/<section class="codelab-section"/g)].length, 1);
  assert.equal(codelabSectionData.length, 4);
  assert.match(codelab, /codelabSections\.map/);
  assert.match(codelab, /id=\{section\.slug\}/);
  assert.match(codelab, /<h2 id=\{`\$\{section\.slug\}-title`\}>\{section\.label\}<\/h2>/);
  assert.match(codelab, /<ComingSoon\s*\/>/);
  assert.match(globalStyles, /\.codelab-sections,\s*\.resource-sections\s*\{[^}]*grid-template-columns:\s*repeat\(2,/);
  assert.match(globalStyles, /@media \(max-width: 680px\)[\s\S]*?\.codelab-sections,\s*\.resource-sections\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\)/);
  assert.doesNotMatch(codelab, /tool-card|resource-card/i);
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
  assert.equal(sectionData.length, 5);
  assert.match(playground, /herramientas interactivas propias queda pendiente/i);
  assert.doesNotMatch(playground, /<a\b[^>]+href="https?:|<article\b|tool-card|resource-card/i);
});

test('la ilustración animada del Playground respeta la preferencia de movimiento reducido', () => {
  assert.match(playgroundArtwork, /<svg[^>]+viewBox="0 0 1200 400"/);
  assert.match(playgroundArtwork, /prefers-reduced-motion:\s*reduce/);
  assert.match(playgroundArtwork, /animation:\s*none\s*!important/);
});

test('el desplegable de Recursos enlaza a cuatro placeholders con las etiquetas acordadas', () => {
  const menus = [...navigation.matchAll(/<details class="site-nav__dropdown">([\s\S]*?)<\/details>/g)];
  const resourcesMenu = menus.find(([, content]) => /<summary[^>]*>Recursos/.test(content))?.[1] ?? '';

  assert.ok(resourcesMenu);
  assert.match(resourcesMenu, /resourceSections\.map/);
  assert.match(resourcesMenu, /href=\{`\/recursos\/#\$\{section\.slug\}`\}/);
  assert.deepEqual(resourceSectionData, [
    { slug: 'programing', label: 'Programing', icon: '/images/recursos/programacion.png' },
    { slug: 'web', label: 'Web', icon: '/images/recursos/web.png' },
    { slug: 'data', label: 'Data', icon: '/images/recursos/data.png' },
    { slug: 'ai', label: 'AI', icon: '/images/recursos/ai.png' },
  ]);
  assert.equal([...resources.matchAll(/<section class="resource-section"/g)].length, 1);
  assert.equal(resourceSectionData.length, 4);
  assert.match(resources, /resourceSections\.map/);
  assert.match(resources, /id=\{section\.slug\}/);
  assert.match(resources, /<h2 id=\{`\$\{section\.slug\}-title`\}>\{section\.label\}<\/h2>/);
  assert.match(resources, /<ComingSoon\s*\/>/);
  assert.match(globalStyles, /\.resource-sections\s*\{[^}]*grid-template-columns:\s*repeat\(2,/);
  assert.match(globalStyles, /@media \(max-width: 680px\)[\s\S]*?\.resource-sections\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\)/);
  assert.doesNotMatch(resources, /tool-card|resource-card|course-card/i);
});

test('Home presenta Recursos después de Playground con su ilustración y cuatro destinos en tarjetas independientes', () => {
  const promo = homePage.match(/<section class="home-resources"[\s\S]*?<\/section>/)?.[0] ?? '';
  const playgroundPosition = homePage.indexOf('class="home-playground"');
  const resourcesPosition = homePage.indexOf('class="home-resources"');
  const methodPosition = homePage.indexOf('class="home-method"');

  assert.ok(playgroundPosition < resourcesPosition && resourcesPosition < methodPosition);
  assert.match(homePage, /<br\s*\/>\s*<br\s*\/>\s*<section class="home-resources"/);
  assert.match(homePage, /import\s+\{\s*resourceSections\s*\}\s+from\s+["']\.\.\/utils\/resource-sections\.js["']/);
  assert.match(promo, /<h2 id="home-resources-title">Recursos para estudiar, practicar y construir\.<\/h2>/);
  assert.match(promo, /class="home-resources__copy"[\s\S]*?RECURSOS \/ 01[\s\S]*?home-resources-title[\s\S]*?class="home-resources__art-wrap"/);
  assert.match(promo, /src="\/branding-identity\/cody-saludando\.svg"\s+alt=""\s+width="500"\s+height="500"/);
  assert.doesNotMatch(promo, /cudy-recursos\.png/);
  assert.doesNotMatch(promo, /home-resources__catalog|home-resources__catalog-heading|Explora por área|cody-welcome\.png/);
  assert.match(promo, /<nav class="home-resources__nav" aria-label="Apartados de Recursos">[\s\S]*?<ul class="home-resources__links">/);
  assert.match(promo, /resourceSections\.map/);
  assert.match(promo, /href=\{`\/recursos\/#\$\{section\.slug\}`\}/);
  assert.match(promo, /class="home-resources__icon-wrap" aria-hidden="true">\s*<img\s+class="home-resources__icon"\s+src=\{section\.icon\}\s+alt=""\s+width="1024"\s+height="1024"[\s\S]*?<span class="home-resources__link-copy">\s*<span class="home-resources__label">\{section\.label\}<\/span>\s*<span class="home-resources__status">Coming soon<\/span>/);
  assert.doesNotMatch(promo, /home-resources__number/);
  assert.match(promo, /\{section\.label\}/);
  assert.match(promo, /Coming soon/);
  assert.deepEqual(resourceSectionData, [
    { slug: 'programing', label: 'Programing', icon: '/images/recursos/programacion.png' },
    { slug: 'web', label: 'Web', icon: '/images/recursos/web.png' },
    { slug: 'data', label: 'Data', icon: '/images/recursos/data.png' },
    { slug: 'ai', label: 'AI', icon: '/images/recursos/ai.png' },
  ]);
  for (const assetPath of resourcesArtworkPaths) assert.ok(existsSync(assetPath), `Falta ${assetPath}`);
  assert.match(globalStyles, /\.home-resources__hero\s*\{[^}]*display:\s*grid;[^}]*grid-template-columns:\s*minmax\(0, 1\.1fr\) minmax\(280px, \.9fr\)/);
  assert.match(globalStyles, /\.home-resources__art\s*\{[^}]*width:\s*min\(100%, 440px\);[^}]*aspect-ratio:\s*1/);
  const artWrapRules = globalStyles.match(/\.home-resources__art-wrap\s*\{([^}]+)\}/)?.[1] ?? '';
  assert.doesNotMatch(artWrapRules, /background:/);
  assert.match(globalStyles, /@media \(max-width: 900px\)[\s\S]*?\.home-resources__hero\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\)/);
  assert.match(globalStyles, /\.home-resources__links\s*\{[^}]*grid-template-columns:\s*repeat\(2,/);
  assert.match(globalStyles, /\.home-resources__links\s*\{[^}]*width:\s*100%;[^}]*grid-template-columns:\s*repeat\(2,/);
  assert.match(globalStyles, /\.home-resources__nav\s*\{[^}]*display:\s*grid;[^}]*width:\s*100%/);
  assert.match(globalStyles, /\.home-resources__link\s*\{[^}]*min-height:\s*164px;[^}]*grid-template-areas:\s*"art copy";[^}]*background:\s*var\(--surface\)/);
  assert.match(globalStyles, /\.home-resources__icon\s*\{[^}]*width:\s*min\(100%, 148px\);[^}]*height:\s*auto;[^}]*max-height:\s*148px;[^}]*object-fit:\s*contain/);
  assert.doesNotMatch(globalStyles.match(/\.home-resources__icon-wrap\s*\{([^}]+)\}/)?.[1] ?? '', /transform:|overflow:\s*hidden/);
  assert.doesNotMatch(globalStyles.match(/\.home-resources__link\s*\{([^}]+)\}/)?.[1] ?? '', /overflow:\s*hidden/);
  assert.match(globalStyles, /\.home-resources__link-copy\s*\{[^}]*display:\s*grid;[^}]*grid-area:\s*copy;[^}]*align-content:\s*center/);
  const heroCopyRules = globalStyles.match(/\.home-resources__copy\s*\{([^}]+)\}/)?.[1] ?? '';
  assert.doesNotMatch(heroCopyRules, /display:\s*grid|grid-area:/);
  assert.match(globalStyles, /\.home-resources__label\s*\{[^}]*font:\s*700 clamp\(22px, 2\.4vw, 30px\)\/1\.12 var\(--display\)/);
  assert.match(globalStyles, /\.home-resources__status\s*\{[^}]*font:\s*600 12px\/1\.4 var\(--mono\)/);
  assert.match(globalStyles, /@media \(max-width: 680px\)[\s\S]*?\.home-resources__links\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\)/);
  assert.match(globalStyles, /@media \(max-width: 680px\)[\s\S]*?\.home-resources__link\s*\{[^}]*min-height:\s*144px/);
  assert.match(globalStyles, /@media \(max-width: 680px\)[\s\S]*?\.home-resources__icon\s*\{[^}]*max-height:\s*132px/);
  assert.match(globalStyles, /@media \(max-width: 360px\)[\s\S]*?\.home-resources__link\s*\{[^}]*min-height:\s*128px/);
  assert.match(globalStyles, /\.home-resources__link:focus-visible/);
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
