# Datacode Academy — memoria del proyecto y guía para agentes

Este documento conserva el contexto de producto, arquitectura, trabajo realizado y pendientes conocidos para continuar el proyecto sin tener que reconstruir su historia desde cero. Se revisó el estado del repositorio y sus archivos el 29 de diciembre de 2026; actualiza esta guía cuando cambien decisiones, cursos o validaciones.

## 1. Objetivo y alcance

Datacode Academy es el repositorio de una plataforma pública de apoyo de lectura para cursos de YouTube. El sitio se presenta actualmente con la marca visual «Cuaderno» y permite organizar contenido por temas, cursos y módulos o lecciones.

Decisiones de producto vigentes:

- El contenido es público y no requiere cuentas.
- Los cursos y lecciones se guardan en Markdown versionable y se publican como páginas estáticas.
- Una lección puede combinar explicación, imágenes, ejemplos de código y su video de YouTube.
- Los bloques de código son para leer y copiar; el sitio no ejecuta el código.
- El catálogo y la jerarquía temática toman como referencia organizativa LuisLlamas.es, sin copiar su marca, textos ni recursos.
- No se incluye CMS, API de contenido, base de datos, seguimiento de estudiantes ni panel administrativo.

## 2. Estado actual

- Aplicación implementada con Astro 7 y JavaScript/TypeScript donde corresponde a Astro.
- Catálogo público organizado por categorías, fichas de curso, páginas de módulos y páginas de lección.
- Estilo neo-brutalista/editorial desarrollado para el catálogo y las páginas de datos, con diseño adaptable, foco visible y acceso por teclado.
- Trece fichas de curso en `content/courses/`, repartidas entre Programación, Desarrollo web y Datos.
- Doce cursos tienen temarios modelados como índices: 183 módulos en total (148 de Datos, 17 de Programación y 18 de Desarrollo web). Cada módulo muestra los temas y subtemas de su referencia con la jerarquía original; siguen siendo índices y no lecciones narrativas completas.
- El único conjunto de lecciones Markdown completas actualmente está en Python desde cero: tres lecciones de muestra con imagen, código y video de referencia.
- Hay un favicon SVG (`public/favicon.svg`) y `SiteLayout.astro` ya lo enlaza. Aún no se ha acordado ni aplicado una versión oficial y uniforme de identidad/favicon.
- Validación más reciente: `npm test` aprobado (8/8) y `npm run build` exitoso con 201 páginas estáticas.
- Git está en la rama `master`, con el commit inicial local `fd364d8` (`Initial commit: Datacode Academy`) y `origin` en `https://github.com/leonardo-jose-marte/datacode-academy.git`. No consta un `push`; el estado del remoto debe comprobarse antes de publicarlo.

## 3. Historial de trabajo del proyecto

1. Se definió un MVP de biblioteca pública de lectura complementaria a cursos de video. Se eligieron Markdown y generación estática, videos integrados, código resaltado/copiar y nada de ejecución, autenticación o CMS.
2. Se inicializó el prototipo en Astro con portada, navegación, catálogo por categoría y páginas de curso. Se añadieron plantillas compartidas para lecciones, imágenes, fragmentos copiables y reproductor adaptable de YouTube, además del índice de lecciones y enlaces anterior/siguiente.
3. Se añadió contenido demostrativo inicial de Python con imágenes locales, ejemplos y un identificador de video de referencia. El texto de la plantilla avisa que el video de muestra debe cambiarse por el video real antes de publicar.
4. Se investigaron la organización de cursos y temas de LuisLlamas.es y el lenguaje visual neo-brutalista de referencia. La interfaz se rediseñó con una dirección original; también se añadieron semántica, enlace para saltar al contenido, foco visible y revisión responsive/accesible.
5. Se integró el temario «Fundamentos de Data Analysis y Business Intelligence» en Datos, respetando los 25 módulos y su orden editorial.
6. Se agregó «Arquitecturas de Datos», con 16 módulos y la estructura de partes del temario fuente.
7. Se incorporaron «Databricks Data Intelligence Platform» (19 módulos) y «Fundamentos de Microsoft Fabric» (18 módulos) a Datos.
8. Se inicializó Git localmente, se configuró el remoto indicado y se creó el commit inicial `fd364d8`, con Junie como coautor. No se hizo push.
9. Se agregó el skill local de navegador `ego-browser` bajo `.agents/skills/ego-browser/` y se preparó ego lite para las revisiones del prototipo. Es tooling auxiliar y no una dependencia de ejecución de la aplicación.
10. Se integraron los índices de «Lógica de programación con PSeInt» (8 módulos) y «Microsoft Power BI: de los datos al insight» (12 módulos) a partir de sus referencias en `public/structure-course-reference/`.
11. Se completaron las referencias restantes: Python desde cero (9), Python para análisis de datos (12), Excel (18), bases de datos y SQL (14), SQL para análisis de datos (10) y JavaScript (18). Se fijó el orden de categorías en Programación, Desarrollo web y Datos, y la ficha de Python mantiene accesibles sus tres lecciones de muestra junto a los módulos.
12. Se conectaron las doce fichas con sus índices fuente completos y se muestran sus temas/subtemas en listas jerárquicas. Se agregaron los grupos preliminares que faltaban en Arquitecturas (17 módulos), Databricks (20), Fabric (19) y Power BI (13); los índices de consulta y cierres editoriales no se tratan como módulos.

Las referencias de temarios que existen en el repositorio están en `public/structure-course-reference/`. Algunos materiales de origen advierten sobre derechos de autor; verifica permisos y atribuciones antes de publicar contenido derivado.

## 4. Catálogo implementado

| Categoría | Curso | Slug | Contenido disponible |
| --- | --- | --- | --- |
| Programación | Lógica de programación con PSeInt | `logica-de-programacion-pseint` | Índice de 8 módulos basado en el manual de Ricardo Saucedo (2015), CC BY-NC-SA 4.0; revisar atribución y condiciones de uso. |
| Programación | Python desde cero | `python-desde-cero` | Índice de 9 unidades y 3 lecciones Markdown de muestra. |
| Desarrollo web | HTML y CSS: primeros pasos | `html-css-primeros-pasos` | Ficha de curso; aún no tiene módulos ni lecciones propias. |
| Desarrollo web | JavaScript: la guía definitiva | `javascript-guia-definitiva` | Índice de material preliminar y 17 capítulos basado en Flanagan (O’Reilly, 2020); revisar permisos antes de publicar material derivado. |
| Datos | Análisis de datos con Python | `analisis-de-datos-python` | Índice de prefacio y 11 capítulos basado en *Python for Data Analysis*; revisar permisos y atribución. |
| Datos | Fundamentos de Data Analysis y Business Intelligence | `fundamentos-data-analysis-bi` | Índice de 25 módulos y temas. |
| Datos | Arquitecturas de Datos | `arquitecturas-de-datos` | Índice jerárquico de 17 módulos, incluido el material preliminar. |
| Datos | Databricks Data Intelligence Platform: Impulsando la Era Agéntica | `databricks-data-intelligence-platform` | Índice jerárquico de 20 módulos, incluido el material preliminar. |
| Datos | Fundamentos de Microsoft Fabric | `fundamentos-microsoft-fabric` | Índice jerárquico de 19 módulos, incluido el material preliminar. |
| Datos | Microsoft Power BI: de los datos al insight | `microsoft-power-bi` | Índice jerárquico de 13 módulos, incluido el prefacio, basado en *Learning Microsoft Power BI* (O'Reilly Early Release, 2022); permisos por revisar antes de publicar material derivado. |
| Datos | Excel: del análisis a la automatización | `excel-completo` | Índice de 18 capítulos basado en *Excel Cookbook* (O’Reilly, 2024); revisar permisos y vigencia de funciones por versión. |
| Datos | Bases de datos y SQL: fundamentos y práctica | `bases-de-datos-y-sql` | Índice de 14 unidades; incluye NoSQL como unidad dentro del recorrido general. |
| Datos | SQL para análisis de datos | `sql-para-analisis-de-datos` | Índice de prefacio y 9 capítulos basado en Tanimura (O’Reilly, 2021); revisar permisos antes de publicar material derivado. |

Las doce rutas con módulos suman 183. El índice decimal de cada referencia se lee al compilar y se muestra completo en la página de cada módulo, respetando los niveles de temas y subtemas; Python desde cero conserva además sus tres lecciones de muestra. Los módulos son páginas de índice didáctico, no lecciones redactadas con video y código.

## 5. Arquitectura y archivos importantes

```text
content/courses/<slug>/course.md             # Metadatos, descripción y módulos del curso
content/courses/<slug>/lessons/<slug>.md     # Lecciones completas en Markdown
public/icon-cards/neobrutalist/               # Iconos de cursos (JPEG de tecnología y SVG conceptuales)
public/favicon.svg                           # Favicon actual, pendiente de estandarizar
public/images/courses/<slug>/                # Imágenes locales de lecciones
public/structure-course-reference/            # Markdown de temarios fuente
src/components/ModuleTopicList.astro          # Presentación recursiva de temas y subtemas
src/content.config.ts                        # Esquemas de contenido de Astro
src/pages/index.astro                        # Portada
src/pages/cursos/index.astro                 # Catálogo agrupado por categoría
src/pages/cursos/[slug].astro                # Ficha y recorrido de curso
src/pages/cursos/[courseSlug]/modulos/[slug].astro  # Página de módulo
src/pages/cursos/[courseSlug]/lecciones/[slug].astro # Página de lección
src/components/CourseCard.astro              # Tarjeta del catálogo
src/components/SiteNav.astro                 # Navegación superior
src/components/SiteFooter.astro              # Pie de sitio
src/components/CodeCopyControls.astro        # Carga los controles para copiar código
src/components/LessonImage.astro             # Imagen y pie de lección
src/components/YouTubePlayer.astro           # Iframe adaptable de YouTube
src/scripts/code-copy.js                     # Botón de copiar con Clipboard API
src/utils/course-modules.js                  # Orden de módulos y rutas anterior/siguiente
src/utils/course-reference.js                # Lectura jerárquica de los índices fuente
src/utils/course-order.js                    # Orden estable de categorías y cursos
src/layouts/SiteLayout.astro                 # Metadatos, favicon, navegación y estilos globales
src/styles/global.css                        # Sistema visual, responsive y estados de interacción
test/course-modules.test.js                  # Pruebas de rutas/orden de módulos
test/course-order.test.js                    # Pruebas del orden del catálogo
test/course-reference-coverage.test.js       # Cobertura de temarios, módulos e iconos
```

Rutas estáticas principales:

- `/` — portada.
- `/cursos/` — catálogo con navegación por temas.
- `/cursos/<course-slug>/` — ficha de curso e índice de módulos o lecciones.
- `/cursos/<course-slug>/modulos/<module-slug>/` — temario y navegación de módulo.
- `/cursos/<course-slug>/lecciones/<lesson-slug>/` — contenido Markdown, imagen, video y navegación de lección.

## 6. Convenciones de contenido

`src/content.config.ts` define las colecciones Astro `courses` y `lessons`.

### Curso

Cada `content/courses/<slug>/course.md` debe incluir frontmatter con:

- `slug`, `title`, `description`.
- `category` y `categorySlug` (la etiqueta visible y su identificador de navegación).
- `level`, `duration`, `order`, `accent`.
- `icon`, limitado ahora mismo a `code`, `web` o `data` por el esquema.
- `parts` y/o `modules` cuando el curso tenga partes o un temario. Los módulos usan `slug`, `order`, `part`, `title`, `summary` y al menos un elemento en `topics`; `duration`, `practice`, `deliverable` y `optional` son opcionales según el esquema.
- `referenceFile` cuando el curso corresponda a un archivo de `public/structure-course-reference/`. Durante la generación estática, `course-reference.js` lee todos sus grupos y entradas decimales, conserva cada nivel anidado y los asocia en orden con los módulos. Un módulo preliminar puede usar `order: 0`; la interfaz muestra la posición secuencial de la ruta sin cambiar los slugs existentes.

Mantén el `slug` de la carpeta y el del frontmatter alineados, el orden editorial fuente y los slugs estables. `course-order.js` fija las categorías Programación, Desarrollo web y Datos; dentro de cada categoría se ordena por `order` y título.

### Lección

Cada lección vive en `content/courses/<course-slug>/lessons/<slug>.md`. Su frontmatter requiere `slug`, `courseSlug`, `title`, `summary`, `order`, `duration`, `heroImage`, `heroImageAlt`, `heroImageCaption`, `videoId` y `videoTitle`. El esquema valida que `videoId` tenga 11 caracteres válidos de YouTube. El cuerpo es Markdown normal; usa cercas de código para ejemplos. Las imágenes locales deben residir bajo `public/images/` y tener texto alternativo descriptivo.

No inventes identificadores de YouTube, imágenes, promesas de contenido ni resultados de cursos. Si un video real aún no fue proporcionado, deja el estado de referencia claramente documentado y no presentes un ejemplo como material oficial.

## 7. Interfaz, accesibilidad y límites conocidos

- La identidad actual usa el nombre visual «Cuaderno» en navegación y metadatos de sitio, aunque el repositorio se llama `datacode-academy`.
- `CourseCard.astro` usa el primer elemento de `technologyIcons` y las fichas muestran el conjunto correspondiente a cada curso. Cada imagen se asigna a un solo curso; las rutas conceptuales de BI, arquitectura y análisis de datos con Python tienen SVG editoriales propios para no reutilizar iconos de tecnologías específicas. El set sigue pendiente de confirmación como iconografía oficial de marca.
- `SiteLayout.astro` carga `/favicon.svg`; que exista ese SVG no significa que la identidad oficial o los formatos/tamaños de favicon estén ya estandarizados.
- Se incorporaron enlace de salto al contenido, estructura semántica, foco visible y adaptación móvil. Una revisión anterior informó que no hubo overflow horizontal a 375 px y que el escaneo de contraste no detectó fallos AA; no se hizo una prueba con lector de pantalla.
- El reproductor usa `youtube-nocookie.com`, carga diferida y título accesible; revisa privacidad, proporción responsive y video real al escribir lecciones.
- El portapapeles usa `navigator.clipboard`; su disponibilidad depende del contexto seguro/navegador y el script muestra un estado de error cuando no puede copiar.
- No se implementa ejecución de código ni editor interactivo.

## 8. Tareas pendientes confirmadas

Estas tareas fueron solicitadas pero **no están implementadas** salvo donde se indica expresamente:

### Identidad visual

- [ ] Definir/recibir los recursos y especificaciones oficiales de marca y estandarizar el favicon a partir de ellos. El SVG actual es provisional/no confirmado como oficial; comprobar variantes, tamaños y metadatos en todas las páginas.
- [x] Integrar iconos por tecnología en tarjetas y páginas de cursos, reemplazando los glifos genéricos y usando textos alternativos procedentes de `technologyIcons`.
- [ ] Confirmar si los recursos neobrutalistas actuales serán el set oficial; cuando se definan los recursos de marca, revisar el esquema de iconos y el fallback accesible.

### Nuevos cursos solicitados

Se integraron como índices todas las referencias presentes en `public/structure-course-reference/`. La categoría se ordena explícitamente como Programación, Desarrollo web y Datos.

- [x] Mostrar cada entrada y subentrada numerada de las doce referencias en su módulo correspondiente, conservando el anidamiento y los grupos preliminares; el archivo fuente sigue siendo la referencia de verdad.

- [x] Python: se completó el índice de nueve unidades en `Python desde cero`; el temario para análisis de datos completa la ficha existente de esa especialidad sin crear un segundo curso Python genérico.
- [x] Excel.
- [x] Bases de datos y SQL general; la fuente incluye una unidad NoSQL dentro de esa ruta.
- [x] SQL para análisis de datos, como ruta separada por su fuente y alcance analítico.
- [x] JavaScript.
- [ ] NoSQL como curso independiente: no existe un temario fuente separado en la carpeta; no se inventó otra ruta.
- [ ] TypeScript.
- [ ] Java.

TypeScript y Java siguen pendientes porque no hay referencias para ellos en la carpeta. Las fichas integradas son índices de los temarios disponibles; las lecciones narrativas, videos e imágenes deben prepararse por separado y con permisos verificados. Cada imagen se asigna a un solo curso; las rutas generales usan ilustraciones conceptuales propias y no duplican iconos de una tecnología concreta.

### Publicación y calidad

- [ ] Confirmar que los identificadores de YouTube de las lecciones de muestra se sustituyan por los videos reales antes de publicación.
- [ ] Completar pruebas de accesibilidad con teclado y lector de pantalla cuando sea posible; repetir pruebas responsive y contraste tras cambios de favicon/iconografía.
- [ ] Verificar permisos/licencias y atribuciones del material derivado de los temarios fuente.
- [ ] Antes de publicar al remoto, comprobar ramas y sincronización; el commit inicial está local y no se ha confirmado un push.

## 9. Comandos de desarrollo y validación

Requisitos: Node.js/npm compatibles con las dependencias del proyecto; dependencias instaladas con el lockfile.

```powershell
npm install
npm run dev
npm test
npm run build
npm run preview
```

`npm run dev` inicia Astro (el prototipo se abrió anteriormente en `http://127.0.0.1:4321/`; no se comprobó si ese servidor sigue activo). Usa `npm test` para las pruebas de Node y `npm run build` para comprobar generación estática. Tras cambiar contenido, revisa las páginas de catálogo, ficha y los módulos/lecciones afectados; verifica links, imágenes, navegación anterior/siguiente y salida de build.

## 10. Git y colaboración

- Rama local observada: `master`.
- Remoto configurado: `origin` → `https://github.com/leonardo-jose-marte/datacode-academy.git`.
- Commit inicial observado: `fd364d81378e0582718a8b1721b142ff1b9ff353` (`Initial commit: Datacode Academy`). Incluye a Junie como coautor.
- No hacer commits ni `push` sin instrucción explícita del usuario. Antes de cualquier operación Git, inspecciona el estado actual y preserva cambios existentes.
- El árbol de trabajo contiene cambios locales de contenido, interfaz, iconos, pruebas y documentación; no se hizo commit ni push.

## 11. Referencias y recursos del proyecto

- Temarios fuente: `public/structure-course-reference/`.
- Skill de navegador guardado en el repositorio: `.agents/skills/ego-browser/SKILL.md` y sus referencias. Úsalo solo cuando sea apropiado para la inspección; no forma parte del bundle de Astro.
- El diseño debe seguir siendo original aunque se consulte LuisLlamas.es para jerarquía editorial o neubrutalism.com para inspiración visual.
- Mantén `AGENT.md` actualizado cuando agregues cursos, cambies el esquema, reemplaces el favicon/iconos o ejecutes validaciones que cambien el estado conocido.