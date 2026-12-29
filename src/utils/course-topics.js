import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { getOrderedCourseModules } from './course-modules.js';
import { parseCourseReference } from './course-reference.js';

function parseTopicText(text) {
  const match = text.match(/^(\d+(?:\.\d+)*)\s+(.+)$/u);

  return {
    number: match?.[1] ?? '',
    title: match?.[2] ?? text,
    children: [],
  };
}

function slugify(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function buildCourseTopicData(course, referenceModules = []) {
  const orderedModules = getOrderedCourseModules(course);

  if (course.data.referenceFile && referenceModules.length !== orderedModules.length) {
    throw new Error(`El índice fuente de ${course.data.slug} no coincide con sus módulos`);
  }

  const modules = [];
  const topics = [];
  const usedSlugs = new Set();

  const addTopicTree = (sourceTopic, module, parentNumbers = [], siblingIndex = 0) => {
    const topic = typeof sourceTopic === 'string' ? parseTopicText(sourceTopic) : sourceTopic;
    const identifier = topic.number || [...parentNumbers, siblingIndex + 1].join('-');
    const baseSlug = slugify(`${module.slug}-${identifier}-${topic.title}`) || `${module.slug}-tema-${topics.length + 1}`;
    let slug = baseSlug;
    let duplicateIndex = 2;

    while (usedSlugs.has(slug)) {
      slug = `${baseSlug}-${duplicateIndex}`;
      duplicateIndex += 1;
    }

    usedSlugs.add(slug);

    const ancestors = [...parentNumbers, topic.title];
    const entry = {
      ...topic,
      slug,
      href: `/cursos/${course.data.slug}/temas/${slug}/`,
      type: 'topic',
      order: topics.length + 1,
      ancestors,
      children: [],
    };

    topics.push({ topic: entry, module, ancestors });
    entry.children = (topic.children ?? []).map((child, index) => addTopicTree(child, module, ancestors, index));

    return entry;
  };

  for (const [moduleIndex, sourceModule] of orderedModules.entries()) {
    const module = { ...sourceModule, outline: [] };
    const sourceTopics = referenceModules[moduleIndex]?.topics
      ?? sourceModule.topics.map(parseTopicText);

    module.outline = sourceTopics.map((topic, index) => addTopicTree(topic, module, [], index));
    modules.push(module);
  }

  return { modules, topics };
}

export function getCourseTopicDataBySlug(courses) {
  return new Map(courses.map((course) => {
    const referenceModules = course.data.referenceFile
      ? parseCourseReference(readFileSync(join(process.cwd(), 'public', 'structure-course-reference', course.data.referenceFile), 'utf8'))
      : [];

    return [course.data.slug, buildCourseTopicData(course, referenceModules)];
  }));
}

export function getCourseTopicPaths(courses, topicDataBySlug = new Map()) {
  return courses.flatMap((course) => {
    const topicData = topicDataBySlug.get(course.data.slug);

    if (!topicData) return [];

    return topicData.topics.map(({ topic, module }, index) => ({
      params: { courseSlug: course.data.slug, slug: topic.slug },
      props: {
        course,
        modules: topicData.modules,
        topic,
        module,
        previousTopic: topicData.topics[index - 1] ?? null,
        nextTopic: topicData.topics[index + 1] ?? null,
        topicOrder: index + 1,
        topicCount: topicData.topics.length,
      },
    }));
  });
}