import assert from 'node:assert/strict';
import test from 'node:test';
import { getCourseModulePaths } from '../src/utils/course-modules.js';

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