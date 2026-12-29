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
  return [...(course.data.modules ?? [])].sort((a, b) => a.order - b.order);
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