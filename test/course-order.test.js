import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { compareCourses } from '../src/utils/course-order.js';

const coursesDirectory = fileURLToPath(new URL('../content/courses/', import.meta.url));

test('ordena las categorías de programación, desarrollo web, datos e ingeniería de datos y cloud', () => {
  const courses = [
    { data: { categorySlug: 'ingenieria-datos-cloud', title: 'Ingeniería de datos y cloud', order: 1 } },
    { data: { categorySlug: 'datos', title: 'Datos', order: 1 } },
    { data: { categorySlug: 'otra', title: 'Aardvark', order: 1 } },
    { data: { categorySlug: 'desarrollo-web', title: 'HTML', order: 2 } },
    { data: { categorySlug: 'programacion', title: 'Python', order: 2 } },
    { data: { categorySlug: 'programacion', title: 'PSeInt', order: 1 } },
  ];

  courses.sort(compareCourses);

  assert.deepEqual(courses.map(({ data }) => data.title), ['PSeInt', 'Python', 'HTML', 'Datos', 'Ingeniería de datos y cloud', 'Aardvark']);
});

test('ordena los cursos de Datos según la secuencia editorial solicitada', () => {
  const courses = readdirSync(coursesDirectory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => {
      const source = readFileSync(join(coursesDirectory, entry.name, 'course.md'), 'utf8');
      const categorySlug = source.match(/^categorySlug: (.+)$/m)?.[1];

      if (categorySlug !== 'datos') return null;

      return {
        slug: source.match(/^slug: (.+)$/m)?.[1],
        data: {
          categorySlug,
          title: source.match(/^title: "(.+)"$/m)?.[1],
          order: Number(source.match(/^order: (\d+)$/m)?.[1]),
        },
      };
    })
    .filter(Boolean)
    .sort(compareCourses);

  assert.deepEqual(courses.map(({ slug }) => slug), [
    'fundamentos-data-analysis-bi',
    'bases-de-datos-y-sql',
    'excel-completo',
    'sql-para-analisis-de-datos',
    'microsoft-power-bi',
    'analisis-de-datos-python',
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