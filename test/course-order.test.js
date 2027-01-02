import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { compareCourses, getFeaturedCourses, homeFeaturedCourseSlugs } from '../src/utils/course-order.js';

const coursesDirectory = fileURLToPath(new URL('../content/courses/', import.meta.url));

function readContentCourses() {
  return readdirSync(coursesDirectory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => {
      const source = readFileSync(join(coursesDirectory, entry.name, 'course.md'), 'utf8');
      const slug = source.match(/^slug: (.+)$/m)?.[1];

      return {
        slug,
        data: {
          slug,
          categorySlug: source.match(/^categorySlug: (.+)$/m)?.[1],
          title: source.match(/^title: "(.+)"$/m)?.[1],
          order: Number(source.match(/^order: (\d+)$/m)?.[1]),
        },
      };
    });
}

test('ordena las categorías de programación, desarrollo web, datos, ingeniería de datos y cloud e inteligencia artificial', () => {
  const courses = [
    { data: { categorySlug: 'ingenieria-datos-cloud', title: 'Ingeniería de datos y cloud', order: 1 } },
    { data: { categorySlug: 'inteligencia-artificial', title: 'Inteligencia Artificial', order: 1 } },
    { data: { categorySlug: 'datos', title: 'Datos', order: 1 } },
    { data: { categorySlug: 'otra', title: 'Aardvark', order: 1 } },
    { data: { categorySlug: 'desarrollo-web', title: 'HTML', order: 2 } },
    { data: { categorySlug: 'programacion', title: 'Python', order: 2 } },
    { data: { categorySlug: 'programacion', title: 'PSeInt', order: 1 } },
  ];

  courses.sort(compareCourses);

  assert.deepEqual(courses.map(({ data }) => data.title), ['PSeInt', 'Python', 'HTML', 'Datos', 'Ingeniería de datos y cloud', 'Inteligencia Artificial', 'Aardvark']);
});

test('Home selecciona sus cuatro cursos en el orden acordado sin alterar la colección', () => {
  const courses = readContentCourses();
  const originalOrder = courses.map(({ slug }) => slug);
  const featuredCourses = getFeaturedCourses(courses, homeFeaturedCourseSlugs);

  assert.deepEqual(featuredCourses.map(({ slug }) => slug), [
    'excel-completo',
    'bases-de-datos-y-sql',
    'microsoft-power-bi',
    'python-desde-cero',
  ]);
  assert.deepEqual(courses.map(({ slug }) => slug), originalOrder);
});

test('avisa cuando falta un curso configurado como destacado', () => {
  assert.throws(
    () => getFeaturedCourses([{ data: { slug: 'excel-completo' } }], homeFeaturedCourseSlugs),
    /El curso destacado "bases-de-datos-y-sql" no existe en la colección\./,
  );
});

test('ordena los cursos de Datos según la secuencia editorial solicitada', () => {
  const courses = readContentCourses()
    .filter(({ data }) => data.categorySlug === 'datos')
    .sort(compareCourses);

  assert.deepEqual(courses.map(({ slug }) => slug), [
    'fundamentos-data-analysis-bi',
    'bases-de-datos-y-sql',
    'excel-completo',
    'sql-para-analisis-de-datos',
    'microsoft-power-bi',
    'analisis-de-datos-python',
    't-sql-consultas-y-analisis',
    'analytics-engineering-sql-dbt',
    'visualizacion-datos-tableau',
  ]);
});

test('desempata cursos del mismo orden por título y envía categorías desconocidas al final', () => {
  const courses = [
    { data: { categorySlug: 'otra', title: 'Zeta', order: 1 } },
    { data: { categorySlug: 'datos', title: 'Zeta', order: 2 } },
    { data: { categorySlug: 'datos', title: 'Alfa', order: 2 } },
  ];

  courses.sort(compareCourses);

  assert.deepEqual(courses.map(({ data }) => data.title), ['Alfa', 'Zeta', 'Zeta']);
});