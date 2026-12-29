import assert from 'node:assert/strict';
import test from 'node:test';
import { getCourseContentGroups, getCourseModulePaths } from '../src/utils/course-modules.js';

test('genera rutas de módulos ordenadas con navegación anterior y siguiente', () => {
  const course = {
    data: {
      slug: 'analisis-bi',
      modules: [
        { slug: 'segundo', order: 2, title: 'Segundo' },
        { slug: 'primero', order: 1, title: 'Primero' },
      ],
    },
  };

  const paths = getCourseModulePaths([course]);

  assert.deepEqual(paths.map(({ params }) => params.slug), ['primero', 'segundo']);
  assert.equal(paths[0].props.previousModule, null);
  assert.equal(paths[0].props.nextModule.title, 'Segundo');
  assert.equal(paths[1].props.previousModule.title, 'Primero');
  assert.equal(paths[1].props.nextModule, null);
  assert.deepEqual(course.data.modules.map(({ slug }) => slug), ['segundo', 'primero']);
});

test('omite cursos sin módulos y conserva el slug de curso en las rutas', () => {
  const paths = getCourseModulePaths([
    { data: { slug: 'sin-modulos' } },
    { data: { slug: 'con-modulos', modules: [{ slug: 'tema', order: 1, title: 'Tema' }] } },
  ]);

  assert.equal(paths.length, 1);
  assert.deepEqual(paths[0].params, { courseSlug: 'con-modulos', slug: 'tema' });
});

test('agrupa los módulos ordenados por parte y añade las lecciones del curso', () => {
  const groups = getCourseContentGroups(
    [
      { slug: 'segundo', order: 2, part: 'Fundamentos', title: 'Segundo' },
      { slug: 'tercero', order: 3, part: 'Práctica', title: 'Tercero' },
      { slug: 'primero', order: 1, part: 'Fundamentos', title: 'Primero' },
    ],
    [
      { slug: 'leccion-2', order: 2, title: 'Lección dos' },
      { data: { slug: 'leccion-1', order: 1, title: 'Lección uno' } },
    ],
  );

  assert.deepEqual(groups.map(({ title }) => title), ['Fundamentos', 'Práctica', 'Lecciones']);
  assert.deepEqual(groups[0].items.map(({ slug }) => slug), ['primero', 'segundo']);
  assert.deepEqual(groups[2].items.map(({ slug }) => slug), ['leccion-1', 'leccion-2']);
  assert.equal(groups[2].items[0].type, 'lesson');
});

test('mantiene disponible un curso sin módulos ni lecciones sin crear grupos vacíos', () => {
  assert.deepEqual(getCourseContentGroups(), []);
});