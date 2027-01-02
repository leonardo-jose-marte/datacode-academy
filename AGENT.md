# Datacode Academy — memoria del proyecto y guía para agentes

Este documento conserva el contexto de producto, arquitectura, trabajo realizado y pendientes conocidos para continuar el proyecto sin tener que reconstruir su historia desde cero. Se actualizó esta guía el 1 de enero de 2027; actualízala cuando cambien decisiones, cursos, validaciones o el flujo de Git.

## 1. Objetivo y alcance

DataCode Academy es una plataforma pública de apoyo de lectura para cursos de YouTube. El sitio organiza contenido por temas, cursos y módulos o lecciones.

Decisiones de producto vigentes:

- El contenido es público y no requiere cuentas.
- Los cursos y lecciones se guardan en Markdown versionable y se publican como páginas estáticas.
- Una lección puede combinar explicación, imágenes, ejemplos de código y su video de YouTube.
- Los bloques de código son para leer y copiar; el sitio no ejecuta el código.
- El catálogo y la jerarquía temática toman como referencia organizativa LuisLlamas.es, sin copiar su marca, textos ni recursos.
- No se incluye CMS, API de contenido, base de datos, seguimiento de estudiantes ni panel administrativo.

## 2. Estado actual

- Aplicación implementada con Astro 7 y JavaScript/TypeScript donde corresponde a Astro.
- Catálogo público organizado por categorías, fichas de curso, páginas de módulo, páginas individuales para cada tema/subtema y páginas de lección.
- Navegación con Home antes de Cursos y desplegables de Playground, Recursos y CodeLab, más un switch claro/oscuro con preferencia persistente; el enlace «Temas» no aparece. «Explorar cursos» se muestra en el hero y no se repite como CTA del menú. Playground conserva Ingeniería, Informática y Diseño, y añade cinco secciones ancladas —Interactivos, Proyects_Labs, Desde_Cero, Cheat_Sheets y RoadMaps— sin herramientas. El menú Recursos enlaza a cuatro anclas —Programing, Web, Data y AI— que muestran `Coming soon`, sin recursos implementados. CodeLab enlaza a cuatro anclas con el mismo estado, sin herramientas.
- `CourseCard.astro` conserva categoría, nivel, descripción y duración en todas las tarjetas del catálogo. La portada usa la variante de icono y título y muestra, en este orden, Excel, Bases de datos y SQL, Microsoft Power BI y Python; el catálogo conserva su orden editorial y las fichas completas.
- Debajo de los destacados, Home presenta un hero de Playground con `public/branding-identity/playgroung-home.svg` a la izquierda, el texto animado «Aprende experimentando», una descripción y CTA; debajo hay cinco botones compactos con los PNG de `public/images/playground-button/`, alineados a la izquierda junto a títulos y descripciones, sin una placa lima individual. Enlazan a sus anclas existentes. A continuación, la sección de Recursos presenta `cody-saludando.svg` ampliado, sin fondo añadido y a la derecha del texto introductorio; debajo muestra cuatro tarjetas independientes en dos columnas —una en móvil—, alineadas al mismo ancho del bloque introductorio. Cada tarjeta usa el icono correspondiente de `public/images/recursos/` a la izquierda, completo y sin recortes, con nombre y `Coming soon` agrupados a la derecha. El texto de las tarjetas usa `.home-resources__link-copy` para mantener aislados esos estilos del hero. No hay tarjeta «Explora por área», `cody-welcome.png` ni contenido de recursos. Los menús de Playground, Recursos y CodeLab reutilizan sus destinos mediante `<details>/<summary>`; Recursos y CodeLab muestran sus cuatro títulos cada uno con `Coming soon`, sin recursos ni herramientas.
- Estilo neo-brutalista/editorial desarrollado para el catálogo y las páginas de datos, con diseño adaptable, foco visible y acceso por teclado.
- Los contenedores del catálogo de Cursos, Recursos, CodeLab y Playground usan una variante ancha de hasta 1480 px con márgenes responsive; el ancho global y las páginas curriculares no cambian. El hero usa `header.png` con un máximo efectivo de 640 px en escritorio y 360 px en móvil, manteniendo su proporción y ajustándose al ancho disponible.
- Identidad de interfaz monocromática en blanco/negro para claro/oscuro; violeta `#7E3BED` marca acciones principales, foco y acentos tipográficos, mientras lima `#C6FF34` aparece en resaltados del hero, Playground y estados seleccionados con texto negro para mantener contraste. Las tarjetas y rutas de curso conservan el color de la tecnología principal; los cinco heroes principales mantienen borde completo y sombra neobrutalista con margen exterior responsive, sobre la cuadrícula global. Home, Cursos, Recursos y CodeLab usan `--paper`; Playground conserva su superficie lima. Las cabeceras curriculares y los raíles enmarcados mantienen `--surface`; el body de lectura permanece transparente.
- `SiteLayout.astro` incluye motivos SVG de código, datos y aprendizaje detrás del contenido principal. Son decorativos y no interactivos, usan acentos violeta/lima con animación CSS discreta y se ocultan en pantallas estrechas; `prefers-reduced-motion` desactiva su movimiento.
- Las fichas, módulos, temas/subtemas y lecciones comparten `CourseContentsNav.astro` a la izquierda y `PageContentsNav.astro` con el índice de la página a la derecha. En escritorio el artículo queda al centro; en tablet los paneles preceden al artículo y en móvil se apilan y contraen.
- Veintiuna fichas de curso en `content/courses/`, repartidas entre Programación (4), Desarrollo web (3), Datos (9), Ingeniería de datos y cloud (4) e Inteligencia Artificial (1).
- Veinte cursos tienen temarios modelados como índices: 307 módulos en total (134 de Datos, 71 de Ingeniería de datos y cloud, 52 de Programación, 35 de Desarrollo web y 15 de Inteligencia Artificial). Cada módulo muestra los temas y subtemas de su referencia con la jerarquía original; siguen siendo índices y no lecciones narrativas completas.
- Los títulos principales usan mayúsculas solo en la presentación CSS de `h1`; los títulos originales en Markdown y los encabezados secundarios no se transforman.
- La compilación genera rutas individuales para todos los temas y subtemas, además de fichas, módulos, lecciones y páginas generales; el build del 1 de enero de 2027 generó 5.224 páginas.
- Validación de esta integración y del estilo: `npm test` pasó 45/45; `npm run build` generó 5.224 páginas; `git diff --check` terminó con código 0 y avisos LF/CRLF.
- El único conjunto de lecciones Markdown completas actualmente está en Python desde cero: tres lecciones de muestra con imagen, código y video de referencia.
- El sitio usa «DataCode Academy» en navegación y metadatos. `public/favicon.png` muestra el monograma oscuro «c.» sobre fondo lima, en contraste con el cuadro del encabezado.
- Validaciones del 30 de diciembre de 2026: pruebas enfocadas de tema 3/3, categoría 2/2, orden de cursos 3/3 e iconos 1/1; las compilaciones de las sesiones correspondientes generaron 3.072 páginas. Las 14 imágenes PNG entonces asignadas existían, tenían firma válida y estaban en `dist`; no quedan `.jpg`/`.jpeg` en `public/icon-cards/neobrutalist`. `git diff --check` terminó con código 0, con avisos de conversión LF/CRLF en `SiteNav.astro` y `SiteLayout.astro`. La suite completa de esa fecha tuvo 16 aprobadas y una falla de cobertura; el estado actual se verificó de nuevo el 31 de diciembre y está anotado abajo.
- Validación visual local del 31 de diciembre de 2026: se inspeccionaron escritorio y móvil en temas claro y oscuro, y 960 px CSS como equivalente de zoom 200 %. Se corrigió el contraste del encabezado naranja (5,56:1 claro; 7,71:1 oscuro), se dejaron visibles los 13 títulos de tarjetas, se aumentó la legibilidad del temario y este inicia contraído en móvil pero sigue expandible. No hubo overflow horizontal ni solapamientos accidentales en las vistas verificadas. `npm run build` generó 3.072 páginas y `git diff --check` terminó sin errores; no se ejecutó `npm test`.
- Los cambios del día se consolidaron en `d6663ea6deb69d72970e91e5e3c8fdfca1199331` (`feat: update theme, catalog, and icons`) y se publicaron a `origin/master`. El reflog registra el push a las 16:45:19 -04:00; `git ls-remote` confirmó ese hash. El GitLog contiene el commit y el push; la actualización que publica el propio log queda como cierre documental separado.
- Validación de esta sesión (31 de diciembre de 2026): se inspeccionó la captura y la página de referencia de LuisLlamas.es y se reprodujo su patrón de navegación en las fichas, módulos, temas y lecciones de todos los cursos. `npm run build` generó 3.072 páginas; ego-browser verificó rutas de Python y otros cursos en 1440, 1024, 393 y 320 px, ambos temas, destinos de anclas y estado activo al inicio/final, sin overflow. `git diff --check` pasó. `npm test` terminó con 17/18; el único fallo sigue siendo la cobertura de 18 referencias fuente frente a 12 cursos integrados, descrita en la sección 8.
- Ajuste visual posterior (31 de diciembre de 2026): la cuadrícula se separó en una capa detrás del contenido; las tarjetas usan el color de la herramienta y las rutas aplican ese color a iconos, acciones y estados activos. Los iconos de lectura se centraron y ampliaron; la portada usa tarjetas horizontales más bajas y texto reducido junto a la mascota.
- Verificación del ajuste: `npm run build` generó 3.072 páginas; `git diff --check` pasó; las parejas de texto y fondo medidas tuvieron contraste mínimo de 4,53:1. `npm test` pasó 19/20; la falla conocida sigue siendo la cobertura de seis referencias fuente adicionales. No se hizo revisión visual renderizada de este último ajuste; queda a cargo del usuario.
- Ajuste de marca posterior (31 de diciembre de 2026): las tarjetas destacadas de la landing heredan el diseño vertical de `CourseCard.astro`; el acento general pasó a violeta `#7E3BED`, con lima `#C6FF34` como acento secundario. El fondo del tema oscuro y el `theme-color` del navegador son negro puro; los colores oficiales de cada tecnología se conservaron.
- Verificación del ajuste: `npm run build` generó 3.072 páginas y `git diff --check` pasó. La suite quedó en 19/20 por la discrepancia ya conocida de 18 referencias de temario frente a 12 fichas; no se hizo inspección visual renderizada, pendiente para el usuario.
- Implementación de secciones y tarjetas (31 de diciembre de 2026): se añadieron enlaces a Playground, Recursos y CodeLab; la página agrupada de Playground contiene solo Ingeniería, Informática y Diseño, y las otras dos rutas muestran «Coming soon». La landing usa icono y título en sus tarjetas destacadas; el catálogo conserva la presentación completa y ambas vistas confinan la cuadrícula isométrica al arte.
- Verificación: `npm run build` generó 3.075 páginas y confirmó las tres rutas; la inspección estructural del HTML encontró cuatro tarjetas destacadas con icono y solo título, las 13 fichas completas del catálogo, las tres categorías de Playground sin herramientas y «Coming soon» en las otras dos páginas. Las pruebas específicas de secciones pasaron 4/4, las de tema 4/4 y `git diff --check` pasó. `npm test` dio 24/25: sigue fallando únicamente la cobertura por las seis referencias extra ya identificadas; no se modificaron cursos ni temarios. La revisión visual renderizada final queda a cargo del usuario.
- Ajuste responsive adicional (31 de diciembre de 2026): Cursos, Recursos, CodeLab y Playground aplican `.container--wide` (máximo 1480 px) con márgenes móviles de 16 px; el ancho global y las páginas de lectura quedan intactos. Se detectó que una regla posterior limitaba `header.png` a 400 px pese al límite declarado de 580 px; la regla efectiva ahora permite hasta 640 px en escritorio y conserva 300 px en móvil. La prueba de secciones comprueba ambos límites y la ausencia de reglas duplicadas para la imagen.
- Corrección de tarjetas (31 de diciembre de 2026): el catálogo conserva la ficha completa de Arquitectura de Datos; la landing selecciona ese curso para Ingeniería de datos y cloud y muestra allí «Fundamentos de Arquitectura de Datos», sin cambiar el título canónico. `test/course-order.test.js` y `test/site-sections.test.js` pasaron 12/12 en conjunto, `npm run build` generó 3.075 páginas y `git diff --check` pasó; el HTML generado confirma ambas presentaciones.
- Corrección de énfasis cromático (31 de diciembre de 2026): `--lime` usa `#C6FF34` también en tema oscuro; el lima se aplica al CTA del encabezado, resaltados del hero, Playground y estados seleccionados con texto negro. El violeta `#7E3BED` conserva las acciones principales y el foco; superficies grandes de catálogo/lectura permanecen neutrales y los colores tecnológicos no cambian. Pruebas enfocadas: 12/12; `npm run build`: 3.075 páginas; `git diff --check`: correcto. `npm test`: 28/29; la falla restante es la cobertura previa de seis referencias de temario sin ficha integrada.
- Ajuste móvil del hero (31 de diciembre de 2026): el máximo de `header.png` aumenta de 300 px a 360 px en móvil, conservando el ajuste al espacio disponible y la proporción de la imagen. `test/site-sections.test.js` pasó 7/7, `npm run build` generó 3.075 páginas y `git diff --check` pasó.
- Motivos SVG del layout (1 de enero de 2027): `SiteLayout.astro` añade dibujos decorativos de código, datos y aprendizaje detrás del contenido. `test/site-layout-animation.test.js` pasó 2/2; la salida de `/` contiene los tres motivos; `npm run build` generó 3.075 páginas y `git diff --check` pasó. `npm test` quedó en 30/31 por la discrepancia conocida de seis referencias de temario sin ficha; no se hizo inspección visual renderizada.
- Navegación y promo de Playground (1 de enero de 2027): Home usa `playgroung-home.svg` y cinco enlaces hacia nuevas anclas; el encabezado despliega las mismas opciones con `<details>/<summary>`. `/playground/` conserva Ingeniería, Informática y Diseño y añade los cinco títulos sin herramientas ni enlaces externos; el SVG desactiva su animación con `prefers-reduced-motion: reduce`.
- Verificación de Playground: `test/site-sections.test.js` pasó 13/13; ego-browser confirmó el menú, los cinco destinos, la imagen 3:1 y la ausencia de overflow en escritorio y a 390 px; los botones tienen 48 px de alto. `npm run build` generó 3.075 páginas y `git diff --check` pasó. `npm test` quedó en 36/37 por las seis referencias fuente conocidas sin ficha (`Data Engineering`, Go, Java, TypeScript, T-SQL y Tableau).
- Rediseño del bloque de Playground en Home (1 de enero de 2027): la ilustración comparte un hero con el texto de escritura animada y CTA a `/playground/`; debajo, cinco accesos con iconografía SVG propia, etiqueta y descripción enlazan a las anclas existentes. El movimiento de la ilustración y del texto se desactiva con `prefers-reduced-motion`; `test/site-sections.test.js` pasó 14/14 y `npm run build` generó 3.075 páginas. `npm test` quedó en 37/38 por las seis referencias fuente conocidas sin ficha (`Data Engineering`, Go, Java, TypeScript, T-SQL y Tableau); `git diff --check` pasó con avisos de conversión LF/CRLF. La aceptación visual renderizada final queda a cargo del usuario.
- Ajuste responsive móvil del bloque de Playground en Home (1 de enero de 2027): el hero mantiene ilustración y texto apilados, el título reduce su escala y, hasta 440 px, los cinco accesos se presentan en filas de ancho completo con objetivos táctiles amplios y el CTA ocupa el ancho disponible. `test/site-sections.test.js` pasó 14/14; `npm run build` generó 3.075 páginas; `git diff --check` pasó con avisos LF/CRLF. `npm test` quedó 37/38 por los seis temarios de referencia adicionales aún no integrados.
- Menú de CodeLab (1 de enero de 2027): el encabezado despliega `Code_Translator`, `SQLoader`, `Sheets_Trainer` y `DAX_Builder`, enlazados a anclas de `/codelab/` definidas desde `src/utils/codelab-sections.js`. Cada destino muestra su título y `Coming soon`, sin implementar herramientas; Recursos y el menú Playground no cambiaron. `test/site-sections.test.js` pasó 15/15, `npm run build` generó 3.075 páginas y `git diff --check` terminó con código 0 (con avisos LF/CRLF).
- Menú de Recursos (1 de enero de 2027): el encabezado despliega `Programing`, `Web`, `Data` y `AI`, enlazados a anclas de `/recursos/` definidas desde `src/utils/resource-sections.js`. Cada destino muestra su título y `Coming soon`, sin añadir recursos; Playground y CodeLab conservan sus menús y destinos.
- Accesos de Playground en Home: los cinco SVG inline se sustituyeron por sus PNG de `public/images/playground-button/`; las alturas mínimas se redujeron de 172 a 156 px en escritorio, 160 a 144 px en móvil y 88 a 80 px en móvil estrecho. `test/site-sections.test.js` pasó 15/15, el build generó 3.075 páginas y los cinco assets están en `dist`; `git diff --check` pasó con avisos LF/CRLF.
- Contraste de hover en tema oscuro: menús y enlaces que usan fondo lima mantienen texto negro, incluidos el contador del menú de Playground y la descripción/flecha de sus accesos en Home; los hovers curriculares con tintes tecnológicos conservan texto claro. `test/dark-hover-contrast.test.js` verifica contraste mínimo WCAG AA y pasó 2/2; tema claro y superficies no lima no se alteraron.
- Ajustes de los accesos de Playground en Home: los cinco PNG se muestran a 112 × 112 px, alineados a la izquierda y sin placas individuales. Sus descripciones se resumieron —«Prueba conceptos en acción», «Proyectos para practicar», «Aprende desde las bases», «Guías de consulta rápida» y «Rutas para aprender por etapas»—, con máximo de 32 caracteres; se mantienen enlaces, foco, hover y responsive. `test/site-sections.test.js` pasó 15/15 y `git diff --check` terminó con código 0 (avisos LF/CRLF).
- Integración de los seis temarios restantes (1 de enero de 2027): se añadieron fichas para Ingeniería de datos, Go, Java, TypeScript, T-SQL y Tableau, cada una con su PNG único y dentro de su categoría. `course-modules.js` deriva los módulos desde la referencia cuando la ficha no declara una lista propia; `course-reference.js` conserva también viñetas anidadas sin numeración y detiene la lectura al terminar el índice formal. `npm test`: 43/43; `npm run build`: 5.003 páginas. Los contrastes medidos de las nuevas combinaciones de texto/acento superan 5,53:1 en claro y 8,56:1 en oscuro. Los derechos y atribuciones de las fuentes siguen pendientes de verificación antes de publicar material derivado.
- Vista previa de Recursos en Home (1 de enero de 2027): después de Playground se añadió una introducción editorial con `cudy-recursos.png` y cuatro tarjetas generadas desde `resource-sections.js`, enlazadas a los placeholders de `/recursos/`; `cody-welcome.png` acompaña la cuadrícula. Los destinos conservan `Coming soon` y no se añadió contenido. `test/site-sections.test.js` pasó 16/16; `npm run build` generó 5.224 páginas; `git diff --check` pasó con avisos de conversión LF/CRLF.
- Ajuste de la vista previa de Recursos en Home (2 de enero de 2027): se reemplazó `cudy-recursos.png` por `cody-saludando.svg`, ampliado hasta 440 px y sin fondo añadido; la ilustración queda a la derecha y el texto a la izquierda. Se conservó `cody-welcome.png` en el catálogo de accesos. `test/site-sections.test.js`: 16/16; `npm run build`: 5.224 páginas; `git diff --check`: sin errores de whitespace (avisos LF/CRLF). No se hizo revisión visual en navegador.
- Simplificación de la vista previa de Recursos en Home (2 de enero de 2027): se quitó la tarjeta «Explora por área» y `cody-welcome.png`; los cuatro accesos ahora son tarjetas independientes en dos columnas, alineadas como las secciones de `/recursos/` y apiladas en móvil. La introducción conserva `cody-saludando.svg` a la derecha del texto. `test/site-sections.test.js`: 16/16; `npm run build`: 5.224 páginas; `git diff --check`: código 0 con avisos LF/CRLF. No se añadió contenido real a Recursos ni se hizo revisión visual renderizada.
- Iconos en accesos de Recursos en Home (2 de enero de 2027): las tarjetas usan `programacion.png`, `web.png`, `data.png` y `ai.png` según su categoría; el conjunto se alinea al ancho del hero y cada imagen permanece completa con `object-fit: contain`. Se corrigió una colisión de `.home-resources__copy` que había alterado el texto del hero: los enlaces ahora usan `.home-resources__link-copy`, preservando el mensaje a la izquierda y `cody-saludando.svg` a la derecha. `test/site-sections.test.js`: 16/16; `npm run build`: 5.224 páginas y los cuatro PNG están presentes en `dist/images/recursos/`; `git diff --check`: código 0, solo avisos de conversión LF/CRLF.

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
13. Se adoptó la navegación editorial lateral en fichas, módulos y lecciones: los módulos se ordenan y agrupan por parte, las lecciones aparecen en su propia sección y cada enlace conduce a su página. El grupo actual se expande y el enlace seleccionado lleva `aria-current="page"`.
14. Se extendió la navegación a todos los temas y subtemas de los índices fuente. `course-topics.js` conserva numeración, texto, orden y niveles anidados, crea slugs/rutas estables y genera una página estática por entrada; el panel principal del módulo ya no repite el índice completo. Las páginas de tema muestran el icono del curso, contexto del módulo, práctica disponible y enlaces anterior/siguiente. La navegación recursiva usa `details`/`summary`, enlaces activos y estilos adaptables; las pruebas llegaron a 13/13 y el build a 3.072 páginas. La revisión visual con ego-browser quedó pendiente en esa etapa y se realizó el 31 de diciembre de 2026.
15. Se añadió un switch accesible para alternar el sitio entre modo claro y oscuro. La selección manual se conserva en `localStorage`; mientras no exista, la interfaz adopta y sigue la preferencia del sistema. Los tokens CSS ajustan fondos, texto, bordes y acentos para mantener legibilidad.
16. Se creó la categoría «Ingeniería de datos y cloud» y se trasladaron allí «Arquitecturas de Datos», «Databricks Data Intelligence Platform» y «Fundamentos de Microsoft Fabric». El catálogo agrupa y ordena la nueva sección después de Datos.
17. Se reordenaron los cursos de Datos: Fundamentos de Data Analysis y Business Intelligence, Bases de datos y SQL, Excel, SQL para análisis de datos y Microsoft Power BI; Análisis de datos con Python queda en la sexta posición. Una prueba lee los metadatos de las fichas y protege la secuencia completa.
18. Se cambiaron las 14 asignaciones de iconos de los 13 cursos a archivos PNG, se restringió el esquema de contenido a esa extensión y se retiraron los 53 archivos JPEG de `public/icon-cards/neobrutalist`. La prueba de cobertura ahora exige PNG existente por asignación y ausencia de JPG/JPEG en la carpeta.
19. Se realizó una auditoría estática inicial de Diseño visual basada en el manifiesto de habilidades: se señalaron el contraste secundario sobre el encabezado naranja (2,83:1), la densidad del temario móvil, el recorte de títulos, los tamaños de textos secundarios y las capas de estilos superpuestas; esos puntos quedaron como hipótesis por confirmar en renderizado.
20. Se completó la inspección visual local en escritorio y móvil, en claro y oscuro, y a 960 px CSS como equivalente de zoom 200 %. Se confirmó y corrigió el contraste insuficiente del texto sobre el encabezado naranja; los 13 títulos del catálogo caben completos, los textos pequeños del temario aumentaron de tamaño y el panel se inicia cerrado en móvil conservando su control expandible. No se detectaron overflow horizontal ni capas accidentales. La comparación con LuisLlamas.es no se realizó; las fases de Comprensión, Facilidad de uso y Feedback siguen pendientes en orden.
21. Se adoptó DataCode Academy como marca visible, se reemplazó el favicon por un PNG con el monograma de alto contraste y se movió el temario plegable al raíl derecho en pantallas amplias. El ancho de lectura crece para aprovechar mejor los laterales y se conserva la disposición móvil apilada; se retiraron las órbitas diagonales que competían con los iconos de las tarjetas.
22. Se contrastó la captura y la página de introducción de Python de LuisLlamas.es, y se añadió `PageContentsNav.astro` para reproducir la navegación curricular izquierda, lectura central e índice de página derecho en las rutas de todos los cursos. En temas, «Contexto del módulo» reemplaza el encabezado repetido; en tablet los paneles van antes del artículo y en móvil se contraen.
23. Se corrigió la jerarquía de color y composición: la cuadrícula queda detrás de superficies opacas; el color de marca de cada tecnología llega a tarjetas, iconos, acciones y estados de navegación; los iconos del lector crecen y se centran; la portada compacta texto y tarjetas. No se modificaron cursos ni temarios.
24. Se unificaron las tarjetas destacadas de la portada con el diseño vertical del catálogo, se cambió el acento general a violeta y se añadió lima como detalle secundario; el tema oscuro y sus metadatos de navegador usan negro puro. Se conservaron los colores de identidad tecnológica y la selección por categoría.
25. Se añadieron las rutas de Playground, Recursos y CodeLab; Playground queda como página agrupada de tres categorías sin herramientas. Se retiró el control manual de tema del encabezado sin quitar la preferencia del sistema/guardada, y se agregó la variante de tarjeta reducida para la portada con cuadrícula isométrica bajo los iconos.
26. Se acortó el título de Arquitecturas de Datos a «Fundamentos de Arquitectura de Datos desde Cero» y su tarjeta de catálogo quedó reducida al título centrado, sin metadatos ni descripción.
27. Se restauró la información completa de la tarjeta de Arquitectura de Datos en el catálogo y se seleccionó como destacado de Ingeniería de datos y cloud en la landing; allí muestra el título breve «Fundamentos de Arquitectura de Datos», sin cambiar el título canónico del curso.
28. Se añadieron al `main` compartido tres motivos SVG animados relacionados con código, datos y aprendizaje. La decoración no recibe eventos, se oculta en móvil y se detiene con movimiento reducido; sus pruebas pasaron 2/2.
29. Se añadió Home como primer enlace de navegación y se retiró el CTA duplicado del menú; «Explorar cursos» permanece en el hero y el selector de tema no cambió. El hero y los bloques curriculares centrales y laterales usan superficies opacas por tema. `test/site-sections.test.js` pasó 8/8, `npm run build` generó 3.075 páginas y `git diff --check` pasó; `npm test` quedó 31/32 por seis referencias de temario sin ficha. No se hizo revisión visual renderizada.
30. Se limitó el relleno opaco a los heroes de Home y Cursos, las cabeceras curriculares y los raíles enmarcados; el body general de lectura y el índice derecho vuelven a ser transparentes. `test/site-sections.test.js` pasó 8/8, `npm run build` generó 3.075 páginas y `git diff --check` pasó. `npm test` quedó 31/32 por las seis referencias de temario sin ficha, una falla ajena al ajuste visual.
31. Home selecciona explícitamente Excel, Bases de datos y SQL, Microsoft Power BI y Python, en ese orden, mediante los slugs de `course.data.slug`, sin alterar el catálogo. Se situó la cuadrícula global en z-index 0 y el header, main y footer por encima en z-index 1 para que las superficies opacas de los heroes de Home y Cursos la cubran. Pruebas focalizadas: 14/14; `npm run build`: 3.075 páginas; el HTML generado confirma el orden; `git diff --check` pasó. `npm test`: 32/33, con la falla conocida de seis temarios de referencia adicionales sin ficha.
32. Home y Cursos usan el fondo opaco `--paper` de Recursos y se apilan sobre la cuadrícula global; el fondo del body y las superficies curriculares no cambiaron. `test/site-sections.test.js`: 9/9; `npm run build`: 3.075 páginas; `git diff --check`: correcto. `npm test`: 32/33; persiste la discrepancia conocida de seis referencias de temario sin ficha. No se hizo revisión renderizada.
33. Se recuperó el marco lateral de los heroes de Home, Cursos, Playground, Recursos y CodeLab con borde completo y sombra dura, gutters de 24 px en escritorio y 12 px en móvil. Las superficies y el ancho global de páginas curriculares permanecen intactos. `test/site-sections.test.js`: 10/10; `npm run build`: 3.075 páginas. `npm test`: 33/34; queda la falla conocida de `course-reference-coverage.test.js` por seis temarios de referencia adicionales sin ficha integrada.
34. Se añadió un menú desplegable de CodeLab con cuatro enlaces compartidos a secciones ancladas, cada una con su título y señal `Coming soon`, sin herramientas. Prueba focalizada: 15/15; build: 3.075 páginas; `git diff --check`: correcto.

Las referencias de temarios que existen en el repositorio están en `public/structure-course-reference/`. Algunos materiales de origen advierten sobre derechos de autor; verifica permisos y atribuciones antes de publicar contenido derivado.

## 4. Catálogo implementado

| Categoría | Curso | Slug | Contenido disponible |
| --- | --- | --- | --- |
| Programación | Lógica de programación con PSeInt | `logica-de-programacion-pseint` | Índice de 8 módulos basado en el manual de Ricardo Saucedo (2015), CC BY-NC-SA 4.0; revisar atribución y condiciones de uso. |
| Programación | Python desde cero | `python-desde-cero` | Índice de 9 unidades y 3 lecciones Markdown de muestra. |
| Programación | Programación con Go | `programacion-con-go` | Índice de 18 módulos; la fuente presupone experiencia previa con otro lenguaje. |
| Programación | Programación con Java | `programacion-con-java` | Índice de 17 módulos, incluido el prefacio; revisar permisos y atribución. |
| Desarrollo web | HTML y CSS: primeros pasos | `html-css-primeros-pasos` | Ficha de curso; aún no tiene módulos ni lecciones propias. |
| Desarrollo web | JavaScript: la guía definitiva | `javascript-guia-definitiva` | Índice de material preliminar y 17 capítulos basado en Flanagan (O’Reilly, 2020); revisar permisos antes de publicar material derivado. |
| Desarrollo web | TypeScript para desarrolladores JavaScript | `typescript-para-javascript` | Índice de 17 módulos; la fuente presupone conocimientos de JavaScript. |
| Datos | Análisis de datos con Python | `analisis-de-datos-python` | Índice de prefacio y 11 capítulos basado en *Python for Data Analysis*; revisar permisos y atribución. |
| Datos | Fundamentos de Data Analysis y Business Intelligence | `fundamentos-data-analysis-bi` | Índice de 25 módulos y temas. |
| Datos | Modelado de datos analíticos con SQL y dbt | `analytics-engineering-sql-dbt` | Índice de 2 unidades sobre Analytics Engineering y DBT 101; verificar permisos y atribución de la referencia. |
| Ingeniería de datos y cloud | Fundamentos de Arquitectura de Datos desde Cero | `arquitecturas-de-datos` | Índice jerárquico de 17 módulos, incluido el material preliminar. |
| Ingeniería de datos y cloud | Databricks Data Intelligence Platform: Impulsando la Era Agéntica | `databricks-data-intelligence-platform` | Índice jerárquico de 20 módulos; permanece en su categoría original de ingeniería de datos. |
| Ingeniería de datos y cloud | Fundamentos de Microsoft Fabric | `fundamentos-microsoft-fabric` | Índice jerárquico de 19 módulos, incluido el material preliminar. |
| Ingeniería de datos y cloud | Fundamentos de ingeniería de datos | `fundamentos-ingenieria-datos` | Índice de 15 grupos; verificar permisos y atribución de la fuente O’Reilly. |
| Datos | Microsoft Power BI: de los datos al insight | `microsoft-power-bi` | Índice jerárquico de 13 módulos, incluido el prefacio, basado en *Learning Microsoft Power BI* (O'Reilly Early Release, 2022); permisos por revisar antes de publicar material derivado. |
| Datos | Excel: del análisis a la automatización | `excel-completo` | Índice de 18 capítulos basado en *Excel Cookbook* (O’Reilly, 2024); revisar permisos y vigencia de funciones por versión. |
| Datos | Bases de datos y SQL: fundamentos y práctica | `bases-de-datos-y-sql` | Índice de 14 unidades; incluye NoSQL como unidad dentro del recorrido general. |
| Datos | SQL para análisis de datos | `sql-para-analisis-de-datos` | Índice de prefacio y 9 capítulos basado en Tanimura (O’Reilly, 2021); revisar permisos antes de publicar material derivado. |
| Datos | T-SQL: consultas y análisis | `t-sql-consultas-y-analisis` | Índice de 15 grupos; la referencia indica publicación autorizada por Microsoft/Pearson. |
| Datos | Visualización de datos con Tableau | `visualizacion-datos-tableau` | Índice de 25 grupos basado en *Tableau Desktop Cookbook*; revisar permisos y atribución. |
| Inteligencia Artificial | Fundamentos-en-ingenieria-en-Inteligencia-Artificial | `diseno-aplicaciones-inteligencia-artificial` | Índice de 15 grupos sobre modelos fundacionales, evaluación, prompting, RAG, agentes y operación; verificar permisos y atribución. |

Orden editorial de la categoría Datos: Fundamentos de Data Analysis y Business Intelligence, Bases de datos y SQL, Excel, SQL para análisis de datos, Microsoft Power BI, Análisis de datos con Python, T-SQL, Analytics Engineering/dbt y Tableau.

Las veinte rutas con módulos suman 307: 134 en Datos, 71 en Ingeniería de datos y cloud, 52 en Programación, 35 en Desarrollo web y 15 en Inteligencia Artificial. Cada referencia se lee al compilar, conserva el orden y los niveles de temas/subtemas numerados y no numerados, y genera una ruta por entrada; el temario completo permanece disponible en la navegación lateral y la página del módulo no repite ese índice. Python desde cero conserva además sus tres lecciones de muestra. Los módulos y las páginas de tema son índices didácticos, no lecciones redactadas con video y código.

## 5. Arquitectura y archivos importantes

```text
content/courses/<slug>/course.md             # Metadatos, descripción y módulos del curso
content/courses/<slug>/lessons/<slug>.md     # Lecciones completas en Markdown
public/icon-cards/neobrutalist/               # Iconos PNG de tecnologías y cursos
public/favicon.png                           # Monograma de DataCode Academy
public/branding-identity/playgroung-home.svg # Ilustración animada del bloque de Playground en Home
src/components/PlaygroundSectionIcon.astro   # PNG de los cinco accesos de Playground en Home
public/images/courses/<slug>/                # Imágenes locales de lecciones
public/structure-course-reference/            # Markdown de temarios fuente
src/components/ModuleTopicList.astro          # Presentación recursiva de temas y subtemas
src/components/CourseTopicNavItems.astro      # Navegación recursiva de temas y subtemas del temario
src/content.config.ts                        # Esquemas de contenido de Astro
src/pages/index.astro                        # Portada y promoción de Playground
src/pages/cursos/index.astro                 # Catálogo agrupado por categoría
src/pages/playground/index.astro              # Tres categorías y cinco secciones ancladas, sin herramientas
src/pages/recursos/index.astro                # Sección de recursos en Coming soon
src/pages/codelab/index.astro                 # Sección CodeLab en Coming soon
src/pages/cursos/[slug].astro                # Ficha y recorrido de curso
src/pages/cursos/[courseSlug]/modulos/[slug].astro  # Página de módulo
src/pages/cursos/[courseSlug]/temas/[slug].astro    # Página individual de cada tema o subtema
src/pages/cursos/[courseSlug]/lecciones/[slug].astro # Página de lección
src/components/CourseCard.astro              # Tarjeta del catálogo
src/components/CourseContentsNav.astro       # Temario lateral para cursos, módulos, temas/subtemas y lecciones
src/components/PageContentsNav.astro         # Índice contextual de encabezados de la página actual
src/components/SiteNav.astro                 # Navegación superior, desplegable de Playground y control de tema
src/components/ComingSoon.astro              # Estado vacío compartido de secciones futuras
src/components/SiteFooter.astro              # Pie de sitio
src/components/CodeCopyControls.astro        # Carga los controles para copiar código
src/components/LessonImage.astro             # Imagen y pie de lección
src/components/YouTubePlayer.astro           # Iframe adaptable de YouTube
src/scripts/code-copy.js                     # Botón de copiar con Clipboard API
src/scripts/theme-toggle.js                  # Preferencia de tema y alternancia opcional
src/utils/course-modules.js                  # Orden, rutas y agrupación del temario
src/utils/course-topics.js                   # Rutas, jerarquía y orden de páginas de tema
src/utils/course-reference.js                # Lectura jerárquica de los índices fuente
src/utils/course-order.js                    # Orden estable de categorías y cursos
src/utils/playground-sections.js              # Etiquetas y destinos compartidos de las cinco secciones nuevas
src/layouts/SiteLayout.astro                 # Metadatos, favicon, navegación y motivos SVG decorativos
src/styles/global.css                        # Sistema visual, responsive y estados de interacción
test/course-modules.test.js                  # Pruebas de rutas/orden de módulos
test/course-topics.test.js                   # Pruebas de estructura y rutas de temas/subtemas
test/course-order.test.js                    # Pruebas del orden del catálogo
test/course-reference-coverage.test.js       # Cobertura de temarios, módulos e iconos
test/theme-toggle.test.js                    # Pruebas de selección y persistencia de tema
test/site-sections.test.js                    # Navegación, promo/menú de Playground, páginas y tarjetas destacadas
test/site-main-headings.test.js                # Mayúsculas visuales globales en títulos principales
test/brand-colors.test.js                     # Tokens y aplicación de acentos de marca
test/site-layout-animation.test.js            # Motivos SVG compartidos y movimiento reducido
```

Rutas estáticas principales:

- `/` — portada.
- `/cursos/` — catálogo con navegación por temas.
- `/playground/` — Ingeniería, Informática y Diseño, más cinco anclas tituladas; sin herramientas implementadas.
- `/recursos/` — sección vacía con señal «Coming soon».
- `/codelab/` — sección vacía con señal «Coming soon».
- `/cursos/<course-slug>/` — ficha con el currículo plegable a la izquierda y el índice de secciones a la derecha.
- `/cursos/<course-slug>/modulos/<module-slug>/` — contexto general del módulo, con ambos paneles; el centro no repite el índice completo.
- `/cursos/<course-slug>/temas/<topic-slug>/` — tema/subtema con contexto, navegación anterior/siguiente y ambos paneles laterales.
- `/cursos/<course-slug>/lecciones/<lesson-slug>/` — lección Markdown, imagen, video y navegación, entre el currículo y el índice de página.

## 6. Convenciones de contenido

`src/content.config.ts` define las colecciones Astro `courses` y `lessons`.

### Curso

Cada `content/courses/<slug>/course.md` debe incluir frontmatter con:

- `slug`, `title`, `description`.
- `category` y `categorySlug` (la etiqueta visible y su identificador de navegación).
- `level`, `duration`, `order`, `accent`.
- `icon`, limitado ahora mismo a `code`, `web` o `data` por el esquema.
- `parts` y/o `modules` cuando el curso tenga partes o un temario. Los módulos usan `slug`, `order`, `part`, `title`, `summary` y al menos un elemento en `topics`; `duration`, `practice`, `deliverable` y `optional` son opcionales según el esquema. Si falta `modules` pero existe `referenceFile`, `course-modules.js` deriva slugs y metadatos de módulo estables desde los encabezados de la fuente.
- `referenceFile` cuando el curso corresponda a un archivo de `public/structure-course-reference/`. Durante la generación estática, `course-reference.js` limita la lectura a la sección del índice, conserva grupos y niveles anidados de viñetas numeradas y sin numeración, y los asocia en orden con los módulos. Un módulo preliminar puede usar `order: 0`; la interfaz muestra la posición secuencial de la ruta sin cambiar los slugs existentes.

Mantén el `slug` de la carpeta y el del frontmatter alineados, el orden editorial fuente y los slugs estables. `course-order.js` fija las categorías Programación, Desarrollo web, Datos, Ingeniería de datos y cloud e Inteligencia Artificial; dentro de cada categoría se ordena por `order` y título.

### Lección

Cada lección vive en `content/courses/<course-slug>/lessons/<slug>.md`. Su frontmatter requiere `slug`, `courseSlug`, `title`, `summary`, `order`, `duration`, `heroImage`, `heroImageAlt`, `heroImageCaption`, `videoId` y `videoTitle`. El esquema valida que `videoId` tenga 11 caracteres válidos de YouTube. El cuerpo es Markdown normal; usa cercas de código para ejemplos. Las imágenes locales deben residir bajo `public/images/` y tener texto alternativo descriptivo.

No inventes identificadores de YouTube, imágenes, promesas de contenido ni resultados de cursos. Si un video real aún no fue proporcionado, deja el estado de referencia claramente documentado y no presentes un ejemplo como material oficial.

## 7. Interfaz, accesibilidad y límites conocidos

- La marca visible del sitio es «DataCode Academy» en navegación, footer, portada y títulos de página.
- `CourseCard.astro` usa el primer elemento de `technologyIcons` y las fichas muestran el conjunto correspondiente a cada curso. El color de la tecnología se aplica a la superficie del icono, bordes y acciones; las fichas, módulos, temas y lecciones muestran el icono principal centrado de 136 px. Las 22 asignaciones de los 21 cursos usan PNG distintos; BI, arquitectura, análisis con Python y los ocho cursos añadidos tienen ilustraciones dedicadas. La carpeta no conserva JPEG. El set sigue pendiente de confirmación como iconografía oficial de marca.
- `SiteLayout.astro` carga `/favicon.png` (96×96): «c.» en tinta oscura sobre el lima del cuadro de marca del encabezado.
- `SiteLayout.astro` presenta motivos SVG decorativos detrás del contenido principal; no reciben eventos y sus animaciones se desactivan con `prefers-reduced-motion: reduce`.
- La navegación superior enlaza Home y Cursos, abre Playground como un desplegable nativo con cinco anclas y conserva Recursos, CodeLab y el switch claro/oscuro; no incluye Temas ni un CTA duplicado de cursos. «Explorar cursos» queda en el hero de la portada. El tema conserva la preferencia guardada en `localStorage` y sigue el sistema mientras no haya una selección guardada; el tema inicial se aplica antes del primer render.
- Se incorporaron enlace de salto al contenido, estructura semántica, foco visible y adaptación móvil. En las rutas de curso, `CourseContentsNav.astro` ocupa el panel izquierdo y `PageContentsNav.astro` el derecho; el índice actual enlaza los encabezados y actualiza `aria-current="location"`. La navegación curricular usa `<details>`/`<summary>` y se contrae en tablet/móvil. Las tarjetas no dibujan las órbitas diagonales que se cruzaban visualmente con los iconos, y las imágenes usan `mix-blend-mode: normal`.
- La ilustración promocional de Playground mantiene sus animaciones internas por defecto y las desactiva con `prefers-reduced-motion: reduce`; las cinco opciones conservan foco visible y objetivos táctiles de al menos 44 px.
- El reproductor usa `youtube-nocookie.com`, carga diferida y título accesible; revisa privacidad, proporción responsive y video real al escribir lecciones.
- El portapapeles usa `navigator.clipboard`; su disponibilidad depende del contexto seguro/navegador y el script muestra un estado de error cuando no puede copiar.
- No se implementa ejecución de código ni editor interactivo.

## 8. Tareas pendientes confirmadas

Estas tareas fueron solicitadas pero **no están implementadas** salvo donde se indica expresamente:

### Identidad visual

- [x] Adoptar «DataCode Academy» como marca visible y sustituir el favicon enlazado por un PNG con monograma oscuro sobre fondo lima. Sigue pendiente confirmar un manual de marca más amplio y sus variantes oficiales.
- [x] Integrar iconos PNG por tecnología en tarjetas y páginas de cursos, reemplazando los glifos genéricos, usando textos alternativos de `technologyIcons` y eliminando las variantes JPG/JPEG.
- [ ] Confirmar si los recursos neobrutalistas actuales serán el set oficial; cuando se definan los recursos de marca, revisar el esquema de iconos y el fallback accesible.

### Navegación editorial

- [x] Aplicar en todos los cursos el patrón de currículo a la izquierda, lectura al centro e índice de la página a la derecha; en móvil los paneles se apilan y contraen.

### Nuevas secciones

- [x] Añadir Playground, Recursos y CodeLab a la navegación; crear Recursos y CodeLab como páginas vacías con «Coming soon».
- [x] Crear una página Playground con Ingeniería, Informática y Diseño, sin inventario ni enlaces de herramientas.
- [x] Añadir bajo los destacados de Home la ilustración animada y cinco botones enlazados a secciones tituladas; el encabezado despliega las mismas opciones sin inventario ni destinos externos.
- [x] Añadir como anclas de `/playground/` Interactivos, Proyects_Labs, Desde_Cero, Cheat_Sheets y RoadMaps; conservar sus tres categorías originales.
- [x] Reorganizar el bloque de Playground en Home según la dirección confirmada: hero con ilustración a la izquierda, texto mecanografiado y CTA a la derecha, más cinco accesos con iconos y descripciones. La aceptación visual renderizada final queda para el usuario.
- [ ] Planificar herramientas interactivas locales propias para las categorías de Playground antes de implementar alguna.
- [ ] Preparar guías, cheat sheets, roadmaps y datasets de Recursos, relacionados con videos de YouTube que expliquen cómo recorrer los repositorios.

### Nuevos cursos solicitados

Se integraron como índices las 20 referencias de curso que existen en `public/structure-course-reference/`. Las categorías se ordenan explícitamente como Programación, Desarrollo web, Datos, Ingeniería de datos y cloud e Inteligencia Artificial.

- [x] Mostrar cada entrada y subentrada numerada o sin numeración de las 20 referencias integradas en su módulo correspondiente, conservando el anidamiento y los grupos preliminares; el archivo fuente sigue siendo la referencia de verdad.

- [x] Python: se completó el índice de nueve unidades en `Python desde cero`; el temario para análisis de datos completa la ficha existente de esa especialidad sin crear un segundo curso Python genérico.
- [x] Excel.
- [x] Bases de datos y SQL general; la fuente incluye una unidad NoSQL dentro de esa ruta.
- [x] SQL para análisis de datos, como ruta separada por su fuente y alcance analítico.
- [x] JavaScript.
- [x] TypeScript: `typescript-para-javascript`, en Desarrollo web, con los 17 módulos del índice y prerrequisito de JavaScript indicado por la fuente.
- [x] Java: `programacion-con-java`, en Programación, con 17 módulos.
- [x] Go: `programacion-con-go`, en Programación, con 18 módulos y la experiencia previa señalada en la referencia.
- [x] Data Engineering: `fundamentos-ingenieria-datos`, en Ingeniería de datos y cloud, con 15 grupos.
- [x] Analytics Engineering y dbt: `analytics-engineering-sql-dbt`, en Datos, con 2 unidades.
- [x] Fundamentos-en-ingenieria-en-Inteligencia-Artificial: `diseno-aplicaciones-inteligencia-artificial`, en Inteligencia Artificial, con 15 grupos.
- [x] Databricks permanece en Ingeniería de datos y cloud; no se reclasifica por contener módulos sobre IA.
- [x] T-SQL: `t-sql-consultas-y-analisis`, en Datos, con 15 grupos.
- [x] Tableau: `visualizacion-datos-tableau`, en Datos, con 25 grupos.
- [ ] NoSQL como curso independiente: no existe un temario fuente separado en la carpeta; no se inventó otra ruta.

Las 20 referencias tienen fichas y la prueba de cobertura valida grupos, títulos, numeración, niveles anidados y la estructura que llega a las páginas generadas; el fallback genera módulos para las fichas sin lista YAML explícita. Las fichas son índices de los temarios disponibles; las lecciones narrativas, videos e imágenes deben prepararse por separado. Los permisos, atribuciones y condiciones de uso de las ocho fuentes incorporadas recientemente quedan pendientes de verificación antes de publicar material derivado. Cada icono PNG se asigna a un solo curso.

### Publicación y calidad

- [ ] Confirmar que los identificadores de YouTube de las lecciones de muestra se sustituyan por los videos reales antes de publicación.
- [ ] Completar pruebas de accesibilidad con teclado y lector de pantalla cuando sea posible; repetir pruebas responsive y contraste tras cambios de favicon/iconografía.
- [ ] Verificar permisos/licencias y atribuciones del material derivado de los temarios fuente.
- [ ] Comparar el catálogo y su jerarquía editorial completos con LuisLlamas.es. Ya se inspeccionó la página de introducción de Python como referencia para la estructura de sus paneles, pero el paso 9 del plan aún no se ha completado para todo el catálogo.

### Auditoría de interfaz por fases

- [x] **Fase 1 — Diseño visual (completada):** revisión renderizada local en escritorio y móvil, temas claro/oscuro y 960 px CSS como equivalente de zoom 200 %. El contraste del encabezado naranja se corrigió (5,56:1 claro; 7,71:1 oscuro), los 13 títulos de tarjetas se muestran completos y todos los cursos usan currículo izquierdo, lectura central e índice derecho en escritorio. Los paneles se apilan/contraen en tablet y móvil; no se observó overflow horizontal a 1440, 1024, 960, 393 ni 320 px.
- [ ] **Fase 2 — Comprensión:** iniciar después de cerrar la Fase 1.
- [ ] **Fase 3 — Facilidad de uso:** iniciar después de completar la Fase 2.
- [ ] **Fase 4 — Feedback:** iniciar después de completar la Fase 3.

La Fase 1 local se cerró con revisión renderizada y ajustes visuales. Se inspeccionó una página externa de LuisLlamas.es para establecer la estructura de paneles; la comparación de todo el catálogo y las fases 2 (Comprensión), 3 (Facilidad de uso) y 4 (Feedback) siguen pendientes y deben realizarse en ese orden. El ajuste visual posterior de color, iconos y portada se verificó con build, contraste y diff, pero no se revisó renderizado; esa comprobación final corresponde al usuario.

## 9. Comandos de desarrollo y validación

Requisitos: Node.js/npm compatibles con las dependencias del proyecto; dependencias instaladas con el lockfile.

```powershell
npm install
npm run dev
npm test
npm run build
npm run preview
```

`npm run dev` inicia Astro. Durante una validación anterior, la instancia preexistente en `http://127.0.0.1:4321/` respondió HTTP 200 y se dejó intacta. Usa `npm test` para las pruebas de Node y `npm run build` para comprobar generación estática. Tras cambiar contenido, revisa páginas de catálogo, ficha, módulo, tema/subtema y lección; verifica enlaces, imágenes, navegación anterior/siguiente y salida de build. El 29 de diciembre de 2026 se ejecutaron `npm test` (13/13), `npm run build` (3.072 páginas) y `git diff --check`. El 30 de diciembre de 2026 el selector de tema pasó 3/3, las pruebas específicas de categoría pasaron 2/2 y 3/3; la prueba enfocada de iconos pasó 1/1, comprobó PNG presentes y ausencia de JPEG, y la build más reciente generó 3.072 páginas. La validación de navegación generó 3.072 páginas y `git diff --check` pasó; ego-browser verificó la referencia y rutas de varios cursos a 1440, 1024, 393 y 320 px, ambos temas, anchors y estado activo. El ajuste cromático y de tarjetas del 31 de diciembre generó 3.072 páginas y `git diff --check` pasó. Contraste medido: 5,62:1 para violeta con blanco, 6,87:1 para violeta claro sobre superficie oscura y 17,75:1 para lima con tinta negra. `npm test` dio 19/20 por seis referencias fuente adicionales a las 12 integradas; no se modificaron esos temarios. La revisión visual renderizada de este último ajuste queda a cargo del usuario.

## 10. Git y colaboración

- Rama local observada: `master`.
- Remoto configurado: `origin` → `https://github.com/leonardo-jose-marte/datacode-academy.git`.
- Commit inicial observado: `fd364d81378e0582718a8b1721b142ff1b9ff353` (`Initial commit: Datacode Academy`). Incluye a Junie como coautor.
- No hacer commits ni `push` sin instrucción explícita del usuario. Antes de cualquier operación Git, inspecciona el estado actual y preserva cambios existentes.
- El historial conocido hasta el 30 de diciembre de 2026, incluido el hash inicial reemplazado por `amend`, los cuatro `push` y el `pull` de `60c3f49`, está documentado en `.agents/memory/GitLog/log-2026-12-30/log.json`; su `README.md` explica el esquema y los límites de evidencia. El push de cierre publicado allí apunta a `d6663ea6deb69d72970e91e5e3c8fdfca1199331`; consulta `git log` y `git ls-remote` para verificar cualquier commit documental posterior.

### Registro diario de commits y pushes

- Al cierre de cada sesión, después de actualizar `AGENT.md` y crear el registro de trabajo en `.agents/memory/YYYY-MM-DD_HH-mm.md`, crea o actualiza `.agents/memory/GitLog/log-YYYY-MM-DD/log.json` y su `README.md` contextual.
- Registra los commits de la sesión con hash completo, fecha/autor, asunto, motivo y estado; indica cuál es el último commit conocido de la sesión. Registra cada `push` como evento separado, con fecha verificable, remoto, rama, hash publicado y motivo. Anota también `pull`/fast-forward cuando ayude a explicar cómo llegó un commit al checkout.
- Si la sesión no creó commits o no hizo `push`, déjalo explícito y conserva como último commit el HEAD comprobado; no inventes hashes, motivos ni horas. Distingue los commits reescritos del historial vigente y marca los datos no verificables.
- No hagas un commit ni un `push` solo para completar el registro: siguen requiriendo instrucción explícita del usuario. Conserva los logs anteriores y no alteres el estado de trabajo preexistente.

## 11. Referencias y recursos del proyecto

- Temarios fuente: `public/structure-course-reference/`.
- Registro cronológico de trabajo: `.agents/memory/`, con archivos Markdown nombrados `YYYY-MM-DD_HH-mm.md`; revisar el registro más reciente junto con esta guía.
- Historial diario de Git: `.agents/memory/GitLog/log-YYYY-MM-DD/`, con un `log.json` y un `README.md` explicativo por día.
- Skill de navegador guardado en el repositorio: `.agents/skills/ego-browser/SKILL.md` y sus referencias. Úsalo solo cuando sea apropiado para la inspección; no forma parte del bundle de Astro.
- El diseño debe seguir siendo original aunque se consulte LuisLlamas.es para jerarquía editorial o neubrutalism.com para inspiración visual.
- Mantén `AGENT.md` actualizado cuando agregues cursos, cambies el esquema, reemplaces el favicon/iconos o ejecutes validaciones que cambien el estado conocido.