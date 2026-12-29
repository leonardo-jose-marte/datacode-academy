const indexHeading = '## 2. Índice Decimal Completo';
const moduleHeadingPattern = /^### (.+)$/;
const topicPattern = /^(\s*)\* \*\*([^*]+)\*\*(?:\s+(.*))?$/;

export function parseCourseReference(markdown) {
  const indexStart = markdown.indexOf(indexHeading);

  if (indexStart === -1) {
    throw new Error(`No se encontró el índice decimal: ${indexHeading}`);
  }

  const modules = [];
  let currentModule;
  let topicLevels = [];

  for (const line of markdown.slice(indexStart).split(/\r?\n/)) {
    const headingMatch = line.match(moduleHeadingPattern);

    if (headingMatch) {
      if (/^(?:About the Author\b|Index\s*(?:\*.*)?$)/.test(headingMatch[1])) {
        currentModule = undefined;
        topicLevels = [];
        continue;
      }

      currentModule = { heading: headingMatch[1], topics: [] };
      modules.push(currentModule);
      topicLevels = [];
      continue;
    }

    if (!currentModule) continue;

    const topicMatch = line.match(topicPattern);
    if (!topicMatch) continue;

    const level = Math.floor(topicMatch[1].length / 2);
    const topic = {
      number: topicMatch[2],
      title: (topicMatch[3] ?? '').trim(),
      children: [],
    };

    if (level === 0) {
      currentModule.topics.push(topic);
    } else {
      const parent = topicLevels[level - 1];

      if (!parent) {
        throw new Error(`La jerarquía del índice no tiene padre para ${topic.number}`);
      }

      parent.children.push(topic);
    }

    topicLevels.length = level + 1;
    topicLevels[level] = topic;
  }

  return modules.map((module) => ({
    ...module,
    topics: module.topics.length > 0
      ? module.topics
      : [{ number: '', title: module.heading.replace(/\s+\*.*$/, ''), children: [] }],
  }));
}