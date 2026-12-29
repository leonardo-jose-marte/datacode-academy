import assert from 'node:assert/strict';
import test from 'node:test';
import { compareCourses } from '../src/utils/course-order.js';

test('ordena las categorías de programación, desarrollo web y datos', () => {
  const courses = [
    { data: { categorySlug: 'datos', title: 'Datos', order: 1 } },
    { data: { categorySlug: 'desarrollo-web', title: 'HTML', order: 2 } },
    { data: { categorySlug: 'programacion', title: 'Python', order: 2 } },
    { data: { categorySlug: 'programacion', title: 'PSeInt', order: 1 } },
  ];

  courses.sort(compareCourses);

  assert.deepEqual(courses.map(({ data }) => data.title), ['PSeInt', 'Python', 'HTML', 'Datos']);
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