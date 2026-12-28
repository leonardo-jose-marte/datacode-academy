# Datacode Academy — memoria del proyecto y guía para agentes

Este documento conserva el contexto de producto, arquitectura, trabajo realizado y pendientes conocidos para continuar el proyecto sin tener que reconstruir su historia desde cero. Se revisó el estado del repositorio y sus archivos el 28 de diciembre de 2026; actualiza esta guía cuando cambien decisiones, cursos o validaciones.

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
- Siete fichas de curso en `content/courses/`, repartidas entre Programación, Desarrollo web y Datos.
- Cuatro temarios de Datos están modelados como índices de módulos: en conjunto contienen 78 módulos. Estos índices conservan títulos, temas y prácticas del material fuente, pero no equivalen a 78 lecciones narrativas completas.
- El único conjunto de lecciones Markdown completas actualmente está en Python desde cero: tres lecciones de muestra con imagen, código y video de referencia.
- Hay un favicon SVG (`public/favicon.svg`) y `SiteLayout.astro` ya lo enlaza. Aún no se ha acordado ni aplicado una versión oficial y uniforme de identidad/favicon.
- El último resultado registrado para el proyecto fue `npm test` aprobado (4/4) y `npm run build` exitoso con 90 páginas generadas. No se repitieron esas pruebas al escribir esta documentación.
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

Las referencias de temarios que existen en el repositorio están en `public/structure-course-reference/`. Algunos materiales de origen advierten sobre derechos de autor; verifica permisos y atribuciones antes de publicar contenido derivado.

## 4. Catálogo implementado

| Categoría | Curso | Slug | Contenido disponible |
| --- | --- | --- | --- |
| Programación | Python desde cero | `python-desde-cero` | 3 lecciones Markdown de muestra. |
| Desarrollo web | HTML y CSS: primeros pasos | `html-css-primeros-pasos` | Ficha de curso; aún no tiene módulos ni lecciones propias. |
| Datos | Análisis de datos con Python | `analisis-de-datos-python` | Ficha de curso; aún no tiene módulos ni lecciones propias. |
| Datos | Fundamentos de Data Analysis y Business Intelligence | `fundamentos-data-analysis-bi` | Índice de 25 módulos y temas. |
| Datos | Arquitecturas de Datos | `arquitecturas-de-datos` | Índice de 16 módulos y temas. |
| Datos | Databricks Data Intelligence Platform: Impulsando la Era Agéntica | `databricks-data-intelligence-platform` | Índice de 19 módulos y temas. |
| Datos | Fundamentos de Microsoft Fabric | `fundamentos-microsoft-fabric` | Índice de 18 módulos y temas. |

Las cuatro rutas con módulos suman 78. Los módulos muestran su temario y, cuando hay datos, duración, práctica y entregable; son páginas de índice didáctico, no páginas de lección redactadas con video y código.

## 5. Arquitectura y archivos importantes

```text
content/courses/<slug>/course.md             # Metadatos, descripción y módulos del curso
content/courses/<slug>/lessons/<slug>.md     # Lecciones completas en Markdown
public/favicon.svg                           # Favicon actual, pendiente de estandarizar
public/images/courses/<slug>/                # Imágenes locales de lecciones
public/structure-course-reference/            # Markdown de temarios fuente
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
src/layouts/SiteLayout.astro                 # Metadatos, favicon, navegación y estilos globales
src/styles/global.css                        # Sistema visual, responsive y estados de interacción
test/course-modules.test.js                  # Pruebas de rutas/orden de módulos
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
- `parts` y/o `modules` cuando el curso tenga partes o un temario. Los módulos ordenados usan `slug`, `order`, `part`, `title`, `summary` y al menos un elemento en `topics`; `duration`, `practice`, `deliverable` y `optional` son opcionales según el esquema.

Mantén el `slug` de la carpeta y el del frontmatter alineados, el orden editorial fuente y los slugs estables. El catálogo construye categorías a partir de `categorySlug`/`category` y ordena cursos con `order`.

### Lección

Cada lección vive en `content/courses/<course-slug>/lessons/<slug>.md`. Su frontmatter requiere `slug`, `courseSlug`, `title`, `summary`, `order`, `duration`, `heroImage`, `heroImageAlt`, `heroImageCaption`, `videoId` y `videoTitle`. El esquema valida que `videoId` tenga 11 caracteres válidos de YouTube. El cuerpo es Markdown normal; usa cercas de código para ejemplos. Las imágenes locales deben residir bajo `public/images/` y tener texto alternativo descriptivo.

No inventes identificadores de YouTube, imágenes, promesas de contenido ni resultados de cursos. Si un video real aún no fue proporcionado, deja el estado de referencia claramente documentado y no presentes un ejemplo como material oficial.

## 7. Interfaz, accesibilidad y límites conocidos

- La identidad actual usa el nombre visual «Cuaderno» en navegación y metadatos de sitio, aunque el repositorio se llama `datacode-academy`.
- `CourseCard.astro` toma `icon` del curso, pero actualmente traduce los tres valores a glifos genéricos (`</>`, `{ }`, `∿`) y los combina con arte decorativo CSS; todavía no hay un sistema de iconos oficiales por curso.
- `SiteLayout.astro` carga `/favicon.svg`; que exista ese SVG no significa que la identidad oficial o los formatos/tamaños de favicon estén ya estandarizados.
- Se incorporaron enlace de salto al contenido, estructura semántica, foco visible y adaptación móvil. Una revisión anterior informó que no hubo overflow horizontal a 375 px y que el escaneo de contraste no detectó fallos AA; no se hizo una prueba con lector de pantalla.
- El reproductor usa `youtube-nocookie.com`, carga diferida y título accesible; revisa privacidad, proporción responsive y video real al escribir lecciones.
- El portapapeles usa `navigator.clipboard`; su disponibilidad depende del contexto seguro/navegador y el script muestra un estado de error cuando no puede copiar.
- No se implementa ejecución de código ni editor interactivo.

## 8. Tareas pendientes confirmadas

Estas tareas fueron solicitadas pero **no están implementadas** salvo donde se indica expresamente:

### Identidad visual

- [ ] Definir/recibir los recursos y especificaciones oficiales de marca y estandarizar el favicon a partir de ellos. El SVG actual es provisional/no confirmado como oficial; comprobar variantes, tamaños y metadatos en todas las páginas.
- [ ] Diseñar e implementar un sistema consistente de iconos oficiales para tarjetas y páginas de cursos. Reemplazar los glifos genéricos de `CourseCard.astro` y los símbolos repetidos en páginas, sin depender solo del color para comunicar categoría.
- [ ] Actualizar el esquema de iconos de `src/content.config.ts` y las representaciones visuales donde corresponda cuando se haya decidido el set definitivo. Mantener fallback accesible y nombres alternativos adecuados.

### Nuevos cursos solicitados

Añadir los siguientes cursos a las categorías adecuadas, usando temarios fuente autorizados, estructura editorial coherente, slugs únicos y contenido no inventado:

- [ ] Python: crear o completar la ruta solicitada, diferenciándola del curso semilla `Python desde cero` que hoy solo tiene tres lecciones de muestra; acordar si se amplía esa ruta o se crea una ruta especializada antes de duplicar contenido.
- [ ] Excel.
- [ ] Bases de datos (fundamentos generales).
- [ ] SQL.
- [ ] NoSQL.
- [ ] JavaScript.
- [ ] TypeScript.
- [ ] Java.

Para cada curso: confirmar temario/alcance y categoría con el usuario, crear `course.md`, decidir si las páginas son módulos de índice o lecciones redactadas, conservar orden editorial, aportar imágenes/video solo si se suministran o autorizan, añadirlo al catálogo de forma automática mediante metadatos y validar rutas/build. No reutilizar la misma ruta ni duplicar el curso Python existente sin una decisión editorial explícita.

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
- El último estado observado durante esta actualización estaba limpio. La documentación nueva de este cambio debe revisarse y confirmarse por separado si el usuario solicita un commit.

## 11. Referencias y recursos del proyecto

- Temarios fuente: `public/structure-course-reference/`.
- Skill de navegador guardado en el repositorio: `.agents/skills/ego-browser/SKILL.md` y sus referencias. Úsalo solo cuando sea apropiado para la inspección; no forma parte del bundle de Astro.
- El diseño debe seguir siendo original aunque se consulte LuisLlamas.es para jerarquía editorial o neubrutalism.com para inspiración visual.
- Mantén `AGENT.md` actualizado cuando agregues cursos, cambies el esquema, reemplaces el favicon/iconos o ejecutes validaciones que cambien el estado conocido.