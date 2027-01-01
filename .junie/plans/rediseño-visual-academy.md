---
sessionId: session-261228-214519-mq0q
---

# Requirements

### Objetivo
Ampliar la portada y la navegación de DataCode Academy con secciones independientes para Playground, Recursos y CodeLab, conservando el estilo neobrutalista editorial y sin crear todavía herramientas ni contenido de recursos.

### Alcance
- Añadir `Home` antes de `Cursos` y conservar `Playground`, `Recursos` y `CodeLab`; retirar `Temas` y el CTA redundante del encabezado, mantener el selector de tema y conservar «Explorar cursos» en el hero.
- Mantener en `/playground/` las categorías Ingeniería, Informática y Diseño; añadir cinco secciones ancladas: Interactivos, Proyects_Labs, Desde_Cero, Cheat_Sheets y RoadMaps. Estas secciones solo presentan su título, sin tarjetas de herramientas, enlaces externos ni herramientas interactivas locales.
- Dejar la planificación de herramientas interactivas propias para una fase futura; no integrar ahora las utilidades ni copiar títulos, textos o recursos de LuisLlamas.
- Crear `/recursos/` y `/codelab/` como páginas independientes vacías, con una señal visible `Coming soon`. Recursos se reserva para futuras guías, cheat sheets, roadmaps y datasets relacionados con videos de YouTube sobre cómo recorrer los repositorios.
- En la landing, mostrar cuatro destacados en este orden: Excel, SQL, Power BI y Python. Mantener la lógica y el componente de tarjetas ya establecidos, sin cambiar el orden ni los metadatos del catálogo.
- Añadir una cuadrícula isométrica detrás de los iconos en las tarjetas del catálogo y de la landing, restringida al área gráfica y sin cubrir iconos, texto ni superficies externas.
- Mantener en el encabezado el control manual de tema claro/oscuro y la preferencia de sistema/guardada.
- Usar `/branding-identity/header.png` en el hero y ampliar los límites horizontales de la landing para reducir los márgenes vacíos, sin ensanchar el catálogo ni las páginas de lectura.
- Ampliar también los contenedores de las páginas de catálogo de Cursos, Recursos, CodeLab y Playground, con márgenes responsive seguros; definir `header.png` con un máximo de 640 px en escritorio y 360 px en móvil, siempre limitado por el ancho disponible.
- Añadir al layout compartido motivos SVG animados relacionados con código, datos y aprendizaje, como decoración discreta detrás del contenido y compatible con movimiento reducido.

### Fuera de alcance
No implementar herramientas Playground, añadir contenidos o recursos, enlazar a utilidades de terceros, crear cursos o modificar temarios.

# Technical Design

### Implementación actual
El proyecto usa Astro con páginas estáticas en `src/pages/` y `SiteLayout.astro` compartido. `SiteNav.astro` contiene Home, Cursos, Playground, Recursos y CodeLab, además del switch de tema persistente; «Explorar cursos» se mantiene una sola vez en el hero. `src/pages/index.astro` selecciona los destacados mediante utilidades de `src/utils/course-order.js`; la portada debe mostrar Excel, SQL, Power BI y Python en ese orden sin modificar el orden completo del catálogo. Debajo de destacados se integra `playgroung-home.svg` y cinco enlaces hacia anclas de `/playground/`; el mismo conjunto de enlaces aparece como desplegable nativo bajo Playground en el encabezado. La portada tiene límites horizontales específicos en `src/styles/global.css`; catálogo y secciones vacías/Playground usan `.container` y requieren una variante de ancho limitada a esas páginas.

### Decisiones clave
- Mantener la ruta agrupada `/playground/` y sus tres categorías existentes; añadir cinco anclas con los nombres indicados por el usuario, enlazadas desde Home y un desplegable de encabezado. No añadir inventario, destinos externos ni herramientas locales.
- Compartir los nombres e identificadores de las cinco opciones entre Home y SiteNav desde una fuente común; usar un `<details>/<summary>` nativo para abrir/cerrar el submenú de Playground con teclado y puntero.
- Colocar `/branding-identity/playgroung-home.svg` después de las tarjetas destacadas y antes de los enlaces flotantes; evitar copiar texto, marca o recursos de LuisLlamas.
- Crear rutas Astro independientes `/recursos/` y `/codelab/`, ambas con un componente compartido de estado vacío; no modelar aún contenido futuro en una colección.
- En el encabezado, retirar el enlace Temas, conservar Cursos y el CTA, mantener Playground/Recursos/CodeLab y volver a exponer el switch accesible de tema usando los tokens e inicialización de preferencia existentes.
- Ampliar mediante reglas específicas de portada los contenedores horizontales de la landing, manteniendo intactos los anchos del catálogo y del lector.
- Aplicar una variante explícita de contenedor ancho solo a Cursos, Recursos, CodeLab y Playground; no cambiar el ancho base del sitio ni las páginas curriculares.
- Mantener la variante de landing de `CourseCard.astro` (icono y título) y su presentación completa en `/cursos/`; cambiar solo la selección/orden de destacados solicitada.
- Dibujar el patrón isométrico como capa CSS bajo el icono dentro de `.course-card__art`, recortada por el área de arte; conservar los fondos propios de tecnología y evitar que el patrón global del `body` se dibuje encima de las tarjetas.
- Integrar motivos SVG inline en el `main` de `SiteLayout.astro`; mantenerlos semánticamente decorativos, sin capturar eventos ni competir con texto o navegación. Animar solo líneas y nodos mediante CSS, con una regla explícita que pause el movimiento en `prefers-reduced-motion`.

### Componentes y archivos
- `src/components/SiteNav.astro`: enlaces de navegación y control de tema claro/oscuro.
- `src/scripts/theme-toggle.js` y `src/layouts/SiteLayout.astro`: comportamiento y arranque del control de tema persistente.
- `AGENT.md`: mantener documentados los destinos del encabezado y el control de tema vigente.
- `src/components/ComingSoon.astro` (nuevo): estado vacío compartido y accesible.
- `src/pages/playground/index.astro` (nuevo): una página agrupada con Ingeniería, Informática y Diseño.
- `src/utils/playground-sections.js` (nuevo): nombres y destinos compartidos de las cinco secciones nuevas.
- `src/pages/index.astro`, `src/components/SiteNav.astro` y `src/styles/global.css`: promo de Playground debajo de destacados, botones enlazados a anclas y menú desplegable responsive.
- `src/pages/recursos/index.astro` y `src/pages/codelab/index.astro` (nuevos): páginas independientes que reutilizan `ComingSoon.astro`.
- `src/components/CourseCard.astro`, `src/pages/index.astro` y `src/styles/global.css`: variante destacada de landing, cuadrícula isométrica, imagen del hero y distribución responsive ampliada.
- `src/layouts/SiteLayout.astro` y `src/styles/global.css`: motivos SVG compartidos de código, datos y aprendizaje, con animación CSS discreta y soporte de movimiento reducido.
- `test/site-sections.test.js` (nuevo): pruebas de rutas, navegación y contenido esperado.
- `test/site-layout-animation.test.js` (nuevo): presencia decorativa del SVG compartido y reglas para movimiento reducido.
- `AGENT.md`: actualizar la navegación y el mapa de páginas después de añadir las rutas.

### Flujo de páginas y tarjetas
```mermaid
graph LR
  Nav[Cabecera] --> Play[Playground]
  Play --> Eng[Ingenieria]
  Play --> Info[Informatica]
  Play --> Design[Diseno]
  Nav --> Resources[Recursos]
  Nav --> CodeLab[CodeLab]
  Resources --> Soon[Estado vacio]
  CodeLab --> Soon
  Home[Landing] --> Card[CourseCard]
  Catalog[Catalogo] --> Card
  Card --> IsoGrid[Cuadricula isometrica]
```

# Testing

### Validaciones
- Ejecutar `npm test` y `npm run build`; comprobar que se generan `/playground/`, `/recursos/` y `/codelab/`, que la navegación apunta a esas rutas y que el control de tema está disponible.
- Verificar que Playground conserva Ingeniería, Informática y Diseño y añade los cinco encabezados nuevos, sin enlaces externos ni inventario de herramientas.
- Verificar que los cinco enlaces de Home y del submenú coinciden con los cinco anclajes de Playground, conservan literalmente sus etiquetas y no introducen inventario ni destinos externos.
- Confirmar que la sección promocional usa el SVG solicitado después de destacados y que el desplegable se puede activar por teclado y puntero, sin desbordarse en móvil.
- Verificar que Recursos y CodeLab muestran `Coming soon` y no presentan recursos, herramientas ni contenido ficticio.
- Inspeccionar el HTML generado de las tarjetas: la variante de landing conserva solo icono y título; las tarjetas de `/cursos/` mantienen categoría, nivel, descripción y duración. Confirmar que la cuadrícula queda dentro del arte y bajo el icono.
- Comprobar que Home muestra Excel, SQL, Power BI y Python en ese orden y que el catálogo conserva su orden e información.
- Comprobar que los heroes de Home y Cursos tienen una superficie opaca por encima del patrón global, sin eliminar la cuadrícula del resto del sitio.
- Verificar que la landing referencia `header.png`, conserva su proporción real y usa contenedores ampliados solo en portada; confirmar en el HTML generado el switch de tema y la ausencia del enlace `Temas`.
- Verificar que `header.png` tenga un ancho máximo efectivo de 640 px en escritorio y 360 px en móvil, sin desbordar pantallas estrechas, y que Cursos, Recursos, CodeLab y Playground usen el contenedor ancho sin perder márgenes.
- Verificar que los motivos SVG del layout sean accesibles como decorativos, no intercepten interacción, usen la paleta del sitio y no se animen con `prefers-reduced-motion: reduce`.
- Mantener separado el fallo conocido de `course-reference-coverage.test.js`: la ejecución actual tuvo 36 aprobadas y 1 falla porque seis referencias adicionales no tienen ficha integrada; no corresponde a estas rutas, botones ni navegación.

# Delivery Steps

### ✓ Step 1: Añadir navegación y páginas independientes de Recursos y CodeLab
El encabezado enlaza las nuevas secciones y Recursos y CodeLab muestran un estado vacío consistente con `Coming soon`.

- En `src/components/SiteNav.astro`, reemplazar el switch de tema por el enlace a `/playground/` y añadir enlaces a `/recursos/` y `/codelab/`; conservar Cursos, Temas y el CTA actual.
- Crear `src/components/ComingSoon.astro` para la señal visual y semántica del estado vacío.
- Actualizar `AGENT.md` con las nuevas rutas y la navegación acordada.
- Crear `src/pages/recursos/index.astro` y `src/pages/codelab/index.astro`, usando `SiteLayout` y el componente compartido.
- Preservar el modo claro/oscuro y la preferencia del sistema/guardada; verificar las rutas y enlaces en la salida de Astro.

### ✓ Step 2: Crear el Playground agrupado con las tres categorías acordadas
`/playground/` presenta Ingeniería, Informática y Diseño en una única página con navegación interna y sin herramientas todavía.

- Crear `src/pages/playground/index.astro` con tres secciones semánticas y enlaces ancla con destinos estables.
- Mantener las secciones sin tarjetas de herramientas ni enlaces externos; indicar que el diseño de herramientas interactivas propias se planificará aparte.
- Aplicar en `src/styles/global.css` la jerarquía editorial neobrutalista y el comportamiento responsive sin copiar marca, textos ni recursos de la referencia.
- Añadir o ajustar pruebas de rutas, encabezados, anchors y ausencia de destinos de herramientas.

### ✓ Step 3: Simplificar las tarjetas de la landing y añadir cuadrícula isométrica
Las tarjetas destacadas de la portada muestran solo icono grande y título, mientras que catálogo y landing comparten una cuadrícula isométrica confinada al arte.

- Añadir una variante de presentación en `src/components/CourseCard.astro` y usarla desde `src/pages/index.astro`; dejar intacta la variante completa de `src/pages/cursos/index.astro`.
- Igualar la huella visual de las destacadas con las tarjetas del catálogo, usar `--technology-accent` en el título y ocultar en la variante de landing categoría, nivel, descripción y duración.
- Añadir en `src/styles/global.css` la cuadrícula isométrica detrás del icono, recortada al área `.course-card__art`, conservando colores tecnológicos, contraste, foco y reglas responsive.
- Ejecutar `npm test` y `npm run build`; inspeccionar las rutas y el HTML generado y distinguir cualquier falla de cobertura de referencias ya conocida.

### ✓ Step 4: Ajustar imagen, navegación, tema y ancho de la landing
El hero usa `header.png`, el encabezado vuelve a ofrecer el cambio claro/oscuro sin el enlace Temas y la portada aprovecha mejor el ancho disponible.

- Cambiar en `src/pages/index.astro` la ilustración del hero a `/branding-identity/header.png`.
- En `src/components/SiteNav.astro`, retirar `/cursos/#temas` y añadir un control accesible claro/oscuro conectado con `src/scripts/theme-toggle.js`, preservando la preferencia de sistema/guardada.
- Ampliar solo los contenedores horizontales de `src/pages/index.astro` mediante estilos específicos en `src/styles/global.css`, conservando márgenes seguros en móvil y los anchos de catálogo/lector.
- Sincronizar `AGENT.md` con la navegación y el control de tema resultantes.
- Actualizar `test/site-sections.test.js` para cubrir la imagen, la navegación y el control; ejecutar las pruebas pertinentes, `npm test`, `npm run build` y `git diff --check`.

### ✓ Step 5: Ampliar las páginas de cursos y secciones independientes
El hero muestra `header.png` con un ancho máximo efectivo de 640 px en escritorio y 360 px en móvil, y Cursos, Recursos, CodeLab y Playground aprovechan mejor el ancho disponible sin afectar las páginas de lectura.

- Definir una variante de contenedor ancho en `src/styles/global.css` con márgenes responsive seguros, sin cambiar el ancho global ni los lectores curriculares.
- Aplicar la variante a los contenedores de `src/pages/cursos/index.astro`, `src/pages/recursos/index.astro`, `src/pages/codelab/index.astro` y `src/pages/playground/index.astro`.
- Corregir el ancho máximo efectivo de `.hero-art__mascot` a 640 px en escritorio y 360 px en móvil, conservando el ajuste al espacio disponible.
- Actualizar `test/site-sections.test.js` y `AGENT.md` para documentar y comprobar el alcance de ancho.
- Ejecutar la prueba enfocada, `npm run build` y `git diff --check`; dejar anotada separadamente cualquier falla de cobertura de temarios que ya existía.

### ✓ Step 6: Restaurar la tarjeta del catálogo y destacar Arquitectura de Datos
El catálogo conserva toda la información de la tarjeta y la landing presenta «Fundamentos de Arquitectura de Datos» como destacado de Ingeniería de datos y cloud.

- Mantener categoría, nivel, descripción y duración en la variante completa de `src/components/CourseCard.astro`; aplicar el título corto solo en la landing.
- Añadir a `src/utils/course-order.js` la excepción explícita que selecciona `arquitecturas-de-datos` como destacado de su categoría, sin alterar los destacados de las otras categorías ni el orden del catálogo.
- Actualizar `test/course-order.test.js` y `test/site-sections.test.js` para cubrir el destacado especial y la separación entre el título de la landing y los metadatos completos del catálogo.
- Sincronizar `AGENT.md`, ejecutar las pruebas enfocadas, `npm run build` y `git diff --check`; revisar ambas tarjetas en el HTML generado.

### ✓ Step 7: Añadir motivos SVG animados al layout compartido
El layout incorpora dibujos SVG discretos de código, datos y aprendizaje detrás del contenido; la animación se detiene cuando se solicita movimiento reducido.

- Añadir en `src/layouts/SiteLayout.astro` una composición SVG inline compartida, marcada como decorativa y aislada de las áreas interactivas.
- Definir en `src/styles/global.css` trazos y nodos en la paleta existente, con movimiento sutil y sin tapar texto, tarjetas ni navegación.
- Desactivar las animaciones nuevas con `prefers-reduced-motion: reduce` y comprobar el comportamiento mediante `test/site-layout-animation.test.js`.
- Actualizar `AGENT.md`; ejecutar la prueba enfocada, `npm test`, `npm run build` y `git diff --check`, registrando por separado cualquier falla previa de cobertura de temarios.

### ✓ Step 8: Aclarar la navegación y limitar las superficies al hero
El encabezado ofrece Home antes de Cursos sin repetir el CTA del hero; las superficies opacas se limitan a los heroes de Home, Cursos y las cabeceras curriculares, sin pintar el body ni el área general de lectura.

- Añadir «Home» como primer enlace de navegación de `src/components/SiteNav.astro`, antes de Cursos; retirar el CTA duplicado de esa navegación, conservando «Explorar cursos» del hero y el selector de tema actual.
- En `src/styles/global.css`, usar `--paper` opaco y apilamiento sobre la cuadrícula en los heroes de Home y Cursos, igual que Recursos; conservar `--surface` en cabeceras curriculares y raíles enmarcados, y retirar el relleno del body y del área general de lectura.
- Añadir o ajustar pruebas de navegación y estilos de superficies; sincronizar `AGENT.md`.
- Ejecutar pruebas enfocadas, `npm test`, `npm run build` y `git diff --check`, separando cualquier falla preexistente de cobertura de temarios.

### ✓ Step 9: Ordenar destacados de Home y corregir el fondo de los heroes
Home muestra Excel, SQL, Power BI y Python en ese orden; los heroes de Home y Cursos usan el fondo opaco de Recursos (`--paper`) y quedan por encima de la cuadrícula global.

- Revisar `src/pages/index.astro` y `src/utils/course-order.js` para seleccionar los cuatro cursos exactos y respetar el orden pedido sin alterar el catálogo ni la presentación de tarjetas.
- Definir al final de `src/styles/global.css` una regla para `.home-hero` y `.catalog-hero` que aplique `--paper` y su apilamiento, sin cambiar el fondo del body ni el de las páginas curriculares.
- Añadir/ajustar pruebas de orden de destacados y superficies de ambos heroes; actualizar `AGENT.md` si la descripción de Home deja de corresponder.
- Ejecutar pruebas focalizadas, `npm test`, `npm run build` y `git diff --check`; distinguir la falla preexistente de cobertura de temarios.

### ✓ Step 10: Recuperar los límites laterales de los heroes principales
Los heroes de Home, Cursos, Playground, Recursos y CodeLab conservan un margen exterior responsive que deja visible su marco y su sombra neobrutalista en ambos lados.

- Ajustar solo los heroes principales con borde completo y sombra dura, manteniendo sus fondos sobre la cuadrícula global.
- Usar 24 px de separación exterior en escritorio y 12 px en móvil, con espacio interior para el contenido; no alterar el ancho global de páginas curriculares.
- Añadir una prueba de regresión para los cinco heroes; `test/site-sections.test.js`: 10/10; `npm run build`: 3.075 páginas; `git diff --check`: correcto. `npm test`: 33/34 por la falla conocida de seis temarios de referencia adicionales sin ficha, ajena a este ajuste.

### ✓ Step 11: Añadir el bloque de Playground y su menú desplegable
Home muestra `playgroung-home.svg` tras los destacados y cinco botones enlazan con secciones tituladas de `/playground/`; la opción Playground del encabezado despliega los mismos destinos.

- Revisar con ego-browser la referencia visual y el sitio local; usarla solo como inspiración de composición, sin copiar contenido ni recursos.
- Añadir a Home la ilustración solicitada y los cinco enlaces flotantes, con un origen común de etiquetas e identificadores.
- Ampliar `/playground/` con anclas y títulos `Interactivos`, `Proyects_Labs`, `Desde_Cero`, `Cheat_Sheets` y `RoadMaps`, preservando Ingeniería, Informática y Diseño y sin añadir herramientas.
- Convertir Playground en un desplegable accesible del encabezado que reutilice esos cinco destinos; mantener responsive, foco visible y uso por teclado.
- Actualizar `AGENT.md` y `test/site-sections.test.js`; la prueba enfocada pasó 13/13, `npm run build` generó 3.075 páginas y `git diff --check` pasó. La revisión de navegador confirmó anclas, proporción 3:1 y ausencia de overflow en escritorio y 390 px; `npm test` dio 36/37 por las seis referencias de temario ya conocidas.

###   Step 12: Revisar la presentación visual de Playground
La implementación del Step 11 está hecha, pero el usuario no aprobó su presentación visual y pidió posponer el rediseño para mañana, 2 de enero de 2027.

- No cambiar la interfaz durante la pausa ni inferir una dirección de diseño nueva.
- Reanudar la revisión cuando el usuario retome el tema y confirme qué aspecto quiere ajustar.