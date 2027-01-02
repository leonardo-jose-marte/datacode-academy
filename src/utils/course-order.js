const categoryOrder = ['programacion', 'desarrollo-web', 'datos', 'ingenieria-datos-cloud', 'inteligencia-artificial'];
export const homeFeaturedCourseSlugs = [
  'excel-completo',
  'bases-de-datos-y-sql',
  'microsoft-power-bi',
  'python-desde-cero',
];

export function compareCourses(first, second) {
  const firstCategory = categoryOrder.indexOf(first.data.categorySlug);
  const secondCategory = categoryOrder.indexOf(second.data.categorySlug);
  const firstRank = firstCategory === -1 ? categoryOrder.length : firstCategory;
  const secondRank = secondCategory === -1 ? categoryOrder.length : secondCategory;

  return firstRank - secondRank
    || first.data.order - second.data.order
    || first.data.title.localeCompare(second.data.title, 'es');
}

export function getFeaturedCourses(courses, courseSlugs) {
  const coursesBySlug = new Map(courses.map((course) => [course.data.slug, course]));

  return courseSlugs.map((slug) => {
    const course = coursesBySlug.get(slug);

    if (!course) throw new Error(`El curso destacado "${slug}" no existe en la colección.`);

    return course;
  });
}