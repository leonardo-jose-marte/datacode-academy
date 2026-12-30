import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCourseReference } from '../src/utils/course-reference.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const referenceDirectory = join(root, 'public', 'structure-course-reference');
const coursesDirectory = join(root, 'content', 'courses');
const iconDirectory = join(root, 'public', 'icon-cards', 'neobrutalist');
const referenceCourses = [
  ['roadmap_definitivo_data_analysis_y_bi.md', 'fundamentos-data-analysis-bi', 25],
  ['temario_arquitecturas_de_datos.md', 'arquitecturas-de-datos', 17],
  ['temario_completo_de_base_de_datos_i_y_sql.md', 'bases-de-datos-y-sql', 14],
  ['temario_completo_de_excel.md', 'excel-completo', 18],
  ['temario_completo_de_python.md', 'python-desde-cero', 9],
  ['temario_completo_de_python_para_analisis_de_datos.md', 'analisis-de-datos-python', 12],
  ['temario_databricks_data_intelligence_platform.md', 'databricks-data-intelligence-platform', 20],
  ['temario_fundamentos_microsoft_fabric.md', 'fundamentos-microsoft-fabric', 19],
  ['temario_javascript_the_definitive_guide.md', 'javascript-guia-definitiva', 18],
  ['temario_learning_microsoft_power_bi.md', 'microsoft-power-bi', 13],
  ['temario_manual_programacion_logica.md', 'logica-de-programacion-pseint', 8],
  ['temario_sql_for_data_analysis.md', 'sql-para-analisis-de-datos', 10],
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
    const indexStart = source.indexOf('## 2. Índice Decimal Completo');
    const sourceModules = [...source.slice(indexStart).matchAll(/^### (.+)$/gm)]
      .filter(([, heading]) => !/^(?:About the Author\b|Index\s*(?:\*.*)?$)/.test(heading));
    const parsedModules = parseCourseReference(source);
    const parsedTopics = parsedModules.flatMap(({ topics }) => flattenTopics(topics));
    const sourceTopics = [...source.slice(indexStart).matchAll(/^(\s*)\* \*\*([^*]+)\*\*(?:\s+(.*))?$/gm)]
      .map(([, indentation, number, title]) => ({
        number,
        title: (title ?? '').trim(),
        depth: Math.floor(indentation.length / 2),
      }));

    assert.ok(existsSync(join(referenceDirectory, reference)), `Falta la referencia ${reference}`);
    assert.match(course, new RegExp(`^slug: ${courseSlug}$`, 'm'));
    assert.match(course, new RegExp(`^referenceFile: ${reference}$`, 'm'));
    assert.equal(moduleSlugs.length, expectedModuleCount, `Cantidad inesperada en ${courseSlug}`);
    const firstModuleOrder = moduleOrders[0] === 0 ? 0 : 1;

    assert.deepEqual(moduleOrders, Array.from({ length: expectedModuleCount }, (_, index) => index + firstModuleOrder));
    assert.equal(moduleSlugs.length, sourceModules.length, `${courseSlug} debe incluir todos los grupos del índice fuente`);
    assert.equal(parsedModules.length, sourceModules.length, `No se interpretaron todos los módulos de ${reference}`);
    assert.deepEqual(
      parsedTopics.filter(({ number }) => number),
      sourceTopics,
      `Los temas, títulos o niveles no coinciden con ${reference}`,
    );
    assert.ok(parsedModules.every(({ topics }) => topics.length > 0), `Hay módulos sin temas en ${reference}`);
    assert.ok(parsedTopics.some(({ depth }) => depth > 0), `No se conservaron subtemas en ${reference}`);
  }
});

test('Arquitecturas de Datos, Databricks y Fabric pertenecen a Ingeniería de datos y cloud', () => {
  const courseSlugs = [
    'arquitecturas-de-datos',
    'databricks-data-intelligence-platform',
    'fundamentos-microsoft-fabric',
  ];

  for (const slug of courseSlugs) {
    const course = readFileSync(join(coursesDirectory, slug, 'course.md'), 'utf8');

    assert.match(course, /^category: Ingeniería de datos y cloud$/m, `${slug} debe mostrar la categoría nueva`);
    assert.match(course, /^categorySlug: ingenieria-datos-cloud$/m, `${slug} debe usar el identificador de la categoría nueva`);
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