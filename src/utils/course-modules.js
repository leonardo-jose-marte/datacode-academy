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