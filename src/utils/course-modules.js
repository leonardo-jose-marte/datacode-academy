import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseCourseReference } from './course-reference.js';

function slugify(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function countTopics(topics) {
  return topics.reduce((count, topic) => count + 1 + countTopics(topic.children), 0);
}

function getReferenceModules(referenceFile) {
  const source = readFileSync(join(process.cwd(), 'public', 'structure-course-reference', referenceFile), 'utf8');

  return parseCourseReference(source).map((sourceModule, index) => {
    const title = sourceModule.heading.replace(/\s+\*.*$/, '').trim();
    const topicCount = countTopics(sourceModule.topics);

    return {
      slug: `${String(index).padStart(2, '0')}-${slugify(title) || `module-${index + 1}`}`,
      order: index,
      part: 'Temario de referencia',
      title,
      summary: `Índice fuente con ${topicCount} ${topicCount === 1 ? 'tema' : 'temas'} y subtemas.`,
      topics: sourceModule.topics.map(({ number, title: topicTitle }) => `${number ? `${number} ` : ''}${topicTitle}`),
    };
  });
}

export function getCourseModulePaths(courses) {
  return courses.flatMap((course) => {
    const modules = getOrderedCourseModules(course);

    return modules.map((module, index) => ({
      params: { courseSlug: course.data.slug, slug: module.slug },
      props: {
        course,
        module,
        previousModule: modules[index - 1] ?? null,
        nextModule: modules[index + 1] ?? null,
      },
    }));
  });
}

export function getOrderedCourseModules(course) {
  const modules = course.data.modules?.length
    ? course.data.modules
    : course.data.referenceFile
      ? getReferenceModules(course.data.referenceFile)
      : [];

  return [...modules].sort((a, b) => a.order - b.order);
}

export function getCourseContentGroups(modules = [], lessons = []) {
  const groups = [];

  for (const module of [...modules].sort((a, b) => a.order - b.order)) {
    const title = module.part?.trim() || 'Temario general';
    let group = groups.find((entry) => entry.type === 'modules' && entry.title === title);

    if (!group) {
      group = { type: 'modules', title, items: [] };
      groups.push(group);
    }

    group.items.push({ ...module, type: 'module' });
  }

  const orderedLessons = lessons
    .map((lesson) => lesson.data ?? lesson)
    .sort((a, b) => a.order - b.order);

  if (orderedLessons.length > 0) {
    groups.push({
      type: 'lessons',
      title: 'Lecciones',
      items: orderedLessons.map((lesson) => ({ ...lesson, type: 'lesson' })),
    });
  }

  return groups;
}