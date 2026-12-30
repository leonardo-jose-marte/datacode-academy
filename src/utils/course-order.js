const categoryOrder = ['programacion', 'desarrollo-web', 'datos', 'ingenieria-datos-cloud'];

export function compareCourses(first, second) {
  const firstCategory = categoryOrder.indexOf(first.data.categorySlug);
  const secondCategory = categoryOrder.indexOf(second.data.categorySlug);
  const firstRank = firstCategory === -1 ? categoryOrder.length : firstCategory;
  const secondRank = secondCategory === -1 ? categoryOrder.length : secondCategory;

  return firstRank - secondRank
    || first.data.order - second.data.order
    || first.data.title.localeCompare(second.data.title, 'es');
}