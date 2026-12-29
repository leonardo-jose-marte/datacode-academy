---
sessionId: session-261228-101844-2sdg
---

# Requisitos

### Objetivo
Crear una web pública de apoyo para cursos de YouTube, donde cada curso reúna lecciones de lectura con imágenes, ejemplos de código y su video correspondiente. La referencia de organización es LuisLlamas.es: navegación por temas y cursos; se toma como inspiración, no como diseño o contenido para copiar.

### Alcance
- Organizar el contenido en temas/categorías → cursos → módulos o lecciones ordenadas.
- Mostrar páginas de curso y lección con texto, imágenes, bloques de código resaltados y copiables, y video de YouTube integrado.
- Facilitar el recorrido del curso con un índice de lecciones y enlaces para avanzar o volver.
- Mantener la primera versión abierta, sin inicio de sesión.

### Fuera de alcance
- Cuentas, progreso, analíticas de estudiantes o administración mediante CMS.
- Ejecución o edición interactiva de código dentro del sitio.
- Copiar literalmente la marca, el contenido o los recursos visuales de luisllamas.es.

# Diseño técnico

### Estado actual y referencia
El repositorio está vacío, sin framework, módulos ni patrones de aplicación existentes. La portada de LuisLlamas.es organiza el acceso mediante cursos y secciones temáticas, y enlaza a páginas de curso; se usará esa jerarquía como orientación.

### Decisiones
- Mantener las lecciones en archivos Markdown versionables y generar páginas estáticas; no introducir CMS, API ni base de datos para el MVP.
- Los ejemplos de código serán de lectura y copia, sin ejecución en navegador.
- Mantener las páginas públicas y accesibles sin cuenta.
- El framework/generador estático queda por elegir al comenzar la implementación; debe admitir Markdown, generación estática y componentes reutilizables.

### Diseño propuesto
Cada curso tendrá metadatos y una secuencia ordenada de lecciones. Las páginas de curso ofrecerán una descripción y su índice; las páginas de lección compondrán Markdown con componentes compartidos para imágenes, video de YouTube y fragmentos de código. La navegación del curso generará enlaces a la lección anterior y siguiente.

### Estructura inicial sugerida
Ajustar los nombres al generador elegido, manteniendo separada la fuente de contenido de la interfaz:
- `content/courses/<curso>/course.md` — metadatos y descripción del curso.
- `content/courses/<curso>/lessons/<leccion>.md` — lección, orden y referencia al video.
- `public/images/courses/<curso>/` — imágenes del material.
- `src/pages/` — portada, catálogo y páginas generadas de cursos/lecciones.
- `src/components/` — navegación, índice del curso, bloque de código y reproductor de video.

### Flujo
```mermaid
graph LR
A[Markdown e imágenes] --> B[Generador estático]
B --> C[Páginas de cursos]
B --> D[Páginas de lecciones]
D --> E[Texto e imágenes]
D --> F[Código resaltado y copiable]
D --> G[Video de YouTube]
C --> H[Estudiante]
E --> H
F --> H
G --> H
```

# Validación

### Enfoque
Validar que el sitio estático presente el material con claridad y que el recorrido público funcione de principio a fin.

### Escenarios principales
- Desde la portada, abrir el catálogo, un curso y una lección; recorrer el índice y los enlaces anterior/siguiente.
- Verificar que el contenido Markdown muestre correctamente títulos, imágenes, bloques de código resaltados y el video de YouTube asignado.
- Comprobar que el botón de copia copia el fragmento mostrado y que el ejemplo no se ejecuta en el sitio.
- Revisar la presentación en móvil y escritorio, incluida la legibilidad del contenido y el tamaño adaptable del video.
- Generar el sitio y confirmar que las páginas internas y recursos locales se resuelven sin enlaces rotos.

# Delivery Steps

### ✓ Step 1: Crear la estructura pública y el catálogo de cursos
La web estática presenta la navegación principal y permite llegar desde temas a cursos y lecciones.
- Inicializar el proyecto con un generador estático compatible con Markdown, una vez elegido durante la implementación.
- Definir la organización de contenido en `content/courses/` y los componentes base en `src/`.
- Implementar la portada, navegación y páginas de catálogo/curso con la jerarquía temática inspirada en LuisLlamas.es, sin replicar su contenido ni marca.
- Asegurar que el catálogo y sus páginas se puedan consultar sin autenticación y se adapten a escritorio y móvil.

### ✓ Step 2: Renderizar lecciones desde Markdown
Las lecciones se publican desde Markdown con texto, imágenes y bloques de código legibles y copiables.
- Añadir metadatos para curso, orden de lección y referencias a recursos en los archivos de contenido.
- Crear la plantilla de lección y los componentes compartidos para imágenes y código con resaltado de sintaxis.
- Añadir el control para copiar los fragmentos al portapapeles; no implementar ejecución de código.
- Comprobar la generación de páginas a partir de un curso de ejemplo y validar la visualización y copia de fragmentos.

### ✓ Step 3: Integrar videos y recorrido de lecciones
Cada lección enlaza su material escrito con el video de YouTube y facilita continuar el curso.
- Integrar el reproductor de YouTube en la página de lección mediante la referencia de video definida en sus metadatos.
- Mostrar un índice de lecciones del curso y enlaces anterior/siguiente según el orden editorial.
- Añadir contenido representativo de prueba con texto, imágenes, código y video para recorrer el flujo completo.
- Validar navegación, enlaces internos, visualización adaptable del reproductor y generación final sin recursos rotos.

### ✓ Step 4: Revisar el temario y las referencias
El contenido del curso de Análisis de Datos y BI y las referencias de estructura y estilo quedan analizados para definir una integración original y coherente con la plataforma.
- Inspeccionar los archivos Markdown de `public/structure-course-reference` y conservar el orden y alcance editorial del temario.
- Consultar las páginas de referencia del curso y la guía de estilo neo-brutalista indicada por el usuario.
- Determinar cómo encajar el curso en la categoría de datos y qué componentes de la interfaz existente necesitan cambios.

### ✓ Step 5: Añadir el curso de Análisis de Datos y BI y rediseñar la interfaz
El catálogo ofrece el nuevo curso de datos y la interfaz adopta un lenguaje neo-brutalista distintivo sin perder legibilidad ni accesibilidad.
- Integrar el curso y sus temas/lecciones a partir del Markdown suministrado, sin inventar contenido que no esté en el temario.
- Rediseñar las páginas relevantes con tipografía y recursos visuales originales inspirados en neo-brutalismo.
- Mantener semántica, contraste, foco visible, teclado y diseño adaptable.
- Ejecutar la compilación, pruebas disponibles y comprobaciones de navegación y accesibilidad que permita el entorno.

### ✓ Step 6: Añadir el curso de Arquitecturas de Datos
El catálogo de Datos incorpora el temario de Arquitecturas de Datos siguiendo el esquema de módulos y páginas ya establecido.
- Revisar `public/structure-course-reference/temario_arquitecturas_de_datos.md` y conservar su alcance y orden editorial.
- Añadir los metadatos y módulos del curso en `content/courses/` con la estructura existente.
- Comprobar el catálogo, las páginas generadas de módulos, la compilación y las pruebas disponibles.

### ✓ Step 7: Añadir los temarios de Databricks y Data Fabric
El catálogo de Datos incorpora ambos temarios desde sus archivos fuente y los presenta con la estructura de cursos ya establecida.
- Revisar los dos archivos Markdown más recientes de `public/structure-course-reference` y conservar su alcance y orden editorial.
- Añadir cada curso en `content/courses/` con metadatos y módulos compatibles con el esquema existente.
- Validar las páginas de curso y módulos, las pruebas disponibles y la compilación.

### ✓ Step 8: Inicializar Git y esperar los datos del remoto
El proyecto queda inicializado localmente en Git; la conexión remota y el commit quedan pendientes de los datos que proporcione el usuario.
- Verificar si el directorio ya pertenece a un repositorio antes de inicializarlo.
- Inicializar Git solo si todavía no existe un repositorio, preservando todos los archivos y cambios.
- No configurar un remoto ni crear commits hasta recibir la información correspondiente del usuario.

### ! Step 9: Adoptar navegación editorial con temario lateral
Las páginas de cursos, módulos, subtemas y lecciones comparten una navegación persistente y jerárquica: cada subtema del temario tiene su propia página, y el panel principal muestra el contenido de la selección activa, no el listado completo del módulo.
- Inspeccionar en ego-browser la organización y el comportamiento de navegación de la página de referencia indicada.
- Revisar las plantillas y generar rutas estáticas independientes para todos los subtemas y niveles anidados del Markdown, preservando títulos, numeración y orden fuente.
- Adaptar el panel lateral para expandir partes, módulos y subtemas, marcar la página activa y mantener el icono de tecnología del curso junto al encabezado del contenido actual.
- Evitar presentar el índice completo de un módulo en el panel principal; mostrar allí únicamente el tema o subtema seleccionado y el material editorial disponible para él.
- Conservar navegación semántica y accesible por teclado, selección activa y adaptación a pantallas pequeñas.
- Validar los cursos con módulos y lecciones, las pruebas disponibles y la compilación.