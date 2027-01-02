import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCourseReference } from '../src/utils/course-reference.js';
import { getOrderedCourseModules } from '../src/utils/course-modules.js';
import { buildCourseTopicData } from '../src/utils/course-topics.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const referenceDirectory = join(root, 'public', 'structure-course-reference');
const coursesDirectory = join(root, 'content', 'courses');
const iconDirectory = join(root, 'public', 'icon-cards', 'neobrutalist');
const referenceCourses = [
  ['roadmap_definitivo_data_analysis_y_bi.md', 'fundamentos-data-analysis-bi', 25],
  ['temario-Analytics-Engineering-SQL-dbt.md', 'analytics-engineering-sql-dbt', 2],
  ['temario-fundamentos-en-ingenieria-en-Inteligencia-Artificial.md', 'diseno-aplicaciones-inteligencia-artificial', 15],
  ['temario_arquitecturas_de_datos.md', 'arquitecturas-de-datos', 17],
  ['temario_completo_de_base_de_datos_i_y_sql.md', 'bases-de-datos-y-sql', 14],
  ['temario_completo_de_excel.md', 'excel-completo', 18],
  ['temario_completo_de_python.md', 'python-desde-cero', 9],
  ['temario_completo_de_python_para_analisis_de_datos.md', 'analisis-de-datos-python', 12],
  ['temario_databricks_data_intelligence_platform.md', 'databricks-data-intelligence-platform', 20],
  ['temario_fundamentals_of_data_engineering.md', 'fundamentos-ingenieria-datos', 15],
  ['temario_fundamentos_microsoft_fabric.md', 'fundamentos-microsoft-fabric', 19],
  ['temario_javascript_the_definitive_guide.md', 'javascript-guia-definitiva', 18],
  ['temario_learning_go.md', 'programacion-con-go', 18],
  ['temario_learning_java.md', 'programacion-con-java', 17],
  ['temario_learning_microsoft_power_bi.md', 'microsoft-power-bi', 13],
  ['temario_learning_typescript.md', 'typescript-para-javascript', 17],
  ['temario_manual_programacion_logica.md', 'logica-de-programacion-pseint', 8],
  ['temario_sql_for_data_analysis.md', 'sql-para-analisis-de-datos', 10],
  ['temario_t-sql_fundamentals.md', 't-sql-consultas-y-analisis', 15],
  ['temario_tableau_desktop_cookbook.md', 'visualizacion-datos-tableau', 25],
];

function flattenTopics(topics, depth = 0) {
  return topics.flatMap((topic) => [
    { number: topic.number, title: topic.title, depth },
    ...flattenTopics(topic.children, depth + 1),
  ]);
}

test('cada temario de referencia tiene una ficha y todos sus módulos', () => {
  const actualReferences = readdirSync(referenceDirectory)
    .filter((name) => name.endsWith('.md'))
    .sort();
  const expectedReferences = referenceCourses.map(([reference]) => reference).sort();

  assert.deepEqual(actualReferences, expectedReferences);

  for (const [reference, courseSlug, expectedModuleCount] of referenceCourses) {
    const course = readFileSync(join(coursesDirectory, courseSlug, 'course.md'), 'utf8');
    const source = readFileSync(join(referenceDirectory, reference), 'utf8');
    const moduleSlugs = [...course.matchAll(/^  - slug: ([a-z0-9-]+)$/gm)];
    const moduleOrders = [...course.matchAll(/^    order: (\d+)$/gm)].map(([, order]) => Number(order));
    const derivedModules = getOrderedCourseModules({ data: { slug: courseSlug, referenceFile: reference } });
    const indexStart = source.indexOf('## 2. Índice Decimal Completo');
    const nextSectionStart = source.indexOf('\n## ', indexStart + '## 2. Índice Decimal Completo'.length);
    const indexContent = source.slice(indexStart, nextSectionStart === -1 ? source.length : nextSectionStart);
    const sourceModules = [...indexContent.matchAll(/^### (.+)$/gm)]
      .filter(([, heading]) => !/^(?:About the Author\b|Index\s*(?:\*.*)?$)/.test(heading));
    const parsedModules = parseCourseReference(source);
    const parsedTopics = parsedModules.flatMap(({ topics }) => flattenTopics(topics));
    const topicData = buildCourseTopicData({ data: { slug: courseSlug, referenceFile: reference } }, parsedModules);
    const generatedTopics = topicData.modules.flatMap(({ outline }) => flattenTopics(outline));
    const sourceTopics = [...indexContent.matchAll(/^([ \t]*)\* \*\*([^*]+)\*\*(?:\s+(.*))?$/gm)]
      .map(([, indentation, number, title]) => ({
        number,
        title: (title ?? '').trim(),
        depth: Math.floor(indentation.length / 2),
      }));
    const sourceUnnumberedTopics = [...indexContent.matchAll(/^([ \t]*)\* (?!\*\*)(.+)$/gm)]
      .map(([, indentation, title]) => ({ number: '', title: title.trim(), depth: Math.floor(indentation.length / 2) }));

    assert.ok(existsSync(join(referenceDirectory, reference)), `Falta la referencia ${reference}`);
    assert.match(course, new RegExp(`^slug: ${courseSlug}$`, 'm'));
    assert.match(course, new RegExp(`^referenceFile: ${reference}$`, 'm'));
    assert.equal(moduleSlugs.length || derivedModules.length, expectedModuleCount, `Cantidad inesperada en ${courseSlug}`);
    const actualModuleOrders = moduleOrders.length ? moduleOrders : derivedModules.map(({ order }) => order);
    const firstModuleOrder = actualModuleOrders[0] === 0 ? 0 : 1;

    assert.deepEqual(actualModuleOrders, Array.from({ length: expectedModuleCount }, (_, index) => index + firstModuleOrder));
    assert.equal(moduleSlugs.length || derivedModules.length, sourceModules.length, `${courseSlug} debe incluir todos los grupos del índice fuente`);
    assert.equal(parsedModules.length, sourceModules.length, `No se interpretaron todos los módulos de ${reference}`);
    assert.deepEqual(generatedTopics, parsedTopics, `Los módulos generados deben conservar los temas y subtemas de ${reference}`);
    assert.deepEqual(
      parsedTopics.filter(({ number }) => number),
      sourceTopics,
      `Los temas, títulos o niveles no coinciden con ${reference}`,
    );
    assert.deepEqual(
      parsedTopics.filter(({ number, title }) => !number && sourceUnnumberedTopics.some((sourceTopic) => sourceTopic.title === title)),
      sourceUnnumberedTopics,
      `Las viñetas y subtemas sin numeración no coinciden con ${reference}`,
    );
    assert.ok(parsedModules.every(({ topics }) => topics.length > 0), `Hay módulos sin temas en ${reference}`);
    assert.ok(parsedTopics.every(({ title }) => indexContent.includes(title)), `Se analizaron notas fuera del índice en ${reference}`);
    if ([...sourceTopics, ...sourceUnnumberedTopics].some(({ depth }) => depth > 0)) {
      assert.ok(parsedTopics.some(({ depth }) => depth > 0), `No se conservaron subtemas en ${reference}`);
    }
  }
});

test('Arquitectura de Datos, Databricks, Data Engineering y Fabric pertenecen a Ingeniería de datos y cloud', () => {
  const courseSlugs = [
    'arquitecturas-de-datos',
    'databricks-data-intelligence-platform',
    'fundamentos-ingenieria-datos',
    'fundamentos-microsoft-fabric',
  ];

  for (const slug of courseSlugs) {
    const course = readFileSync(join(coursesDirectory, slug, 'course.md'), 'utf8');

    assert.match(course, /^category: Ingeniería de datos y cloud$/m, `${slug} debe mostrar la categoría nueva`);
    assert.match(course, /^categorySlug: ingenieria-datos-cloud$/m, `${slug} debe usar el identificador de la categoría nueva`);
  }
});

test('el curso nuevo de IA usa su categoría y el título indicado; Databricks conserva ingeniería de datos', () => {
  const course = readFileSync(join(coursesDirectory, 'diseno-aplicaciones-inteligencia-artificial', 'course.md'), 'utf8');

  assert.match(course, /^category: Inteligencia Artificial$/m);
  assert.match(course, /^categorySlug: inteligencia-artificial$/m);
  assert.match(course, /^title: "Fundamentos-en-ingenieria-en-Inteligencia-Artificial"$/m);

  const databricksCourse = readFileSync(join(coursesDirectory, 'databricks-data-intelligence-platform', 'course.md'), 'utf8');
  assert.match(databricksCourse, /^category: Ingeniería de datos y cloud$/m);
  assert.match(databricksCourse, /^categorySlug: ingenieria-datos-cloud$/m);
});

test('los ocho cursos nuevos conservan la categoría solicitada y un icono dedicado', () => {
  const expectedCourses = [
    ['fundamentos-ingenieria-datos', 'Ingeniería de datos y cloud', 'ingenieria-datos-cloud', 'data-engineering'],
    ['analytics-engineering-sql-dbt', 'Datos', 'datos', 'dbt'],
    ['diseno-aplicaciones-inteligencia-artificial', 'Inteligencia Artificial', 'inteligencia-artificial', 'ai-engineering'],
    ['programacion-con-go', 'Programación', 'programacion', 'golang'],
    ['programacion-con-java', 'Programación', 'programacion', 'java'],
    ['typescript-para-javascript', 'Desarrollo web', 'desarrollo-web', 'typescript'],
    ['t-sql-consultas-y-analisis', 'Datos', 'datos', 'sql-server'],
    ['visualizacion-datos-tableau', 'Datos', 'datos', 'tableau'],
  ];

  for (const [slug, category, categorySlug, icon] of expectedCourses) {
    const course = readFileSync(join(coursesDirectory, slug, 'course.md'), 'utf8');

    assert.match(course, new RegExp(`^slug: ${slug}$`, 'm'));
    assert.match(course, new RegExp(`^category: ${category}$`, 'm'));
    assert.match(course, new RegExp(`^categorySlug: ${categorySlug}$`, 'm'));
    assert.match(course, new RegExp(`^    file: ${icon}$`, 'm'));
    assert.doesNotMatch(course, /^modules:/m, `${slug} debe tomar sus módulos de la referencia`);
  }
});

test('todos los iconos asignados a cursos tienen su recurso correspondiente', () => {
  const assignments = new Map();

  for (const entry of readdirSync(coursesDirectory, { withFileTypes: true }).filter((item) => item.isDirectory())) {
    const course = readFileSync(join(coursesDirectory, entry.name, 'course.md'), 'utf8');
    const iconAssignments = [...course.matchAll(/^  - name: .+\r?\n    file: ([a-z0-9-]+)\r?\n    extension: ([a-z]+)$/gm)];
    const iconFiles = iconAssignments.map(([, file, extension]) => {
      assert.equal(extension, 'png', `El icono de ${entry.name} debe usar PNG`);
      return `${file}.${extension}`;
    });

    assert.equal(iconFiles.length, [...course.matchAll(/^  - name:/gm)].length, `El curso ${entry.name} debe declarar PNG para cada icono`);
    assert.ok(iconFiles.length > 0, `El curso ${entry.name} no declara iconos`);
    for (const iconFile of iconFiles) {
      assert.ok(existsSync(join(iconDirectory, iconFile)), `Falta el icono ${iconFile} en ${entry.name}`);
      assert.ok(!assignments.has(iconFile), `El icono ${iconFile} se repite en ${assignments.get(iconFile)} y ${entry.name}`);
      assignments.set(iconFile, entry.name);
    }
  }

  assert.deepEqual(
    readdirSync(iconDirectory).filter((file) => /\.(?:jpe?g)$/i.test(file)),
    [],
    'La carpeta de iconos no debe conservar archivos JPG o JPEG',
  );
});