import assert from 'node:assert/strict';
import test from 'node:test';
import { buildCourseTopicData, getCourseTopicPaths } from '../src/utils/course-topics.js';

const course = {
  data: {
    slug: 'analisis-bi',
    modules: [
      { slug: 'segundo-modulo', order: 2, part: 'Práctica', title: 'Segundo módulo', summary: 'Resumen dos', topics: ['Ensayo'] },
      { slug: 'primer-modulo', order: 1, part: 'Fundamentos', title: 'Primer módulo', summary: 'Resumen uno', topics: ['Tema'] },
    ],
  },
};

test('prepara todos los niveles del temario como temas ordenados con enlaces propios', () => {
  const data = buildCourseTopicData(course, [
    {
      topics: [
        { number: '1.1', title: '¿Qué es BI?', children: [{ number: '1.1.1', title: 'Por qué importa', children: [] }] },
      ],
    },
    { topics: [{ number: '2.1', title: 'Análisis', children: [] }] },
  ]);

  assert.deepEqual(data.modules.map(({ slug }) => slug), ['primer-modulo', 'segundo-modulo']);
  assert.deepEqual(data.topics.map(({ topic }) => topic.number), ['1.1', '1.1.1', '2.1']);
  assert.equal(data.modules[0].outline[0].children[0].href, `/cursos/analisis-bi/temas/${data.modules[0].outline[0].children[0].slug}/`);
  assert.equal(data.modules[0].outline[0].title, '¿Qué es BI?');
  assert.equal(data.modules[0].outline[0].children[0].title, 'Por qué importa');
  assert.deepEqual(data.modules[0].outline[0].children[0].ancestors, ['¿Qué es BI?', 'Por qué importa']);
  assert.equal(new Set(data.topics.map(({ topic }) => topic.slug)).size, 3);
});

test('genera una página por cada tema con navegación editorial anterior y siguiente', () => {
  const data = buildCourseTopicData(course, [
    { topics: [{ number: '1.1', title: 'Primero', children: [{ number: '1.1.1', title: 'Segundo', children: [] }] }] },
    { topics: [{ number: '2.1', title: 'Tercero', children: [] }] },
  ]);
  const paths = getCourseTopicPaths([course], new Map([[course.data.slug, data]]));

  assert.deepEqual(paths.map(({ params }) => params.courseSlug), ['analisis-bi', 'analisis-bi', 'analisis-bi']);
  assert.equal(paths.length, 3);
  assert.equal(paths[0].props.topic.title, 'Primero');
  assert.equal(paths[0].props.previousTopic, null);
  assert.equal(paths[0].props.nextTopic.topic.title, 'Segundo');
  assert.equal(paths[1].props.previousTopic.topic.title, 'Primero');
  assert.equal(paths[1].props.nextTopic.topic.title, 'Tercero');
  assert.equal(paths[2].props.previousTopic.topic.title, 'Segundo');
  assert.equal(paths[2].props.nextTopic, null);
  assert.equal(paths[0].props.modules[0].outline[0].href, `/cursos/analisis-bi/temas/${paths[0].params.slug}/`);
});

test('convierte los temas declarados en course.md sin perder numeración ni textos', () => {
  const data = buildCourseTopicData(course);

  assert.deepEqual(data.topics.map(({ topic }) => topic.title), ['Tema', 'Ensayo']);
  assert.equal(data.topics[0].topic.number, '');
  assert.equal(data.topics[1].module.slug, 'segundo-modulo');
});