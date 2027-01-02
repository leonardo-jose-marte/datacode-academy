---
sessionId: session-261228-214519-mq0q
---

# Requirements

### Objetivo
Ampliar la portada y la navegación de DataCode Academy con secciones independientes para Playground, Recursos y CodeLab, conservando el estilo neobrutalista editorial y sin crear todavía herramientas ni contenido de recursos.

### Alcance
- Integrar cada nuevo temario de `public/structure-course-reference/` como ficha navegable completa, conservando literalmente sus módulos, temas y subtemas e incorporando un icono propio existente en `public/icon-cards/`; el nuevo curso de aplicaciones de IA pertenece a `Inteligencia Artificial` y Databricks conserva su categoría `Ingeniería de datos y cloud`.
- Mostrar en mayúsculas los títulos principales (`h1`) de todas las páginas sin alterar el texto fuente ni los títulos secundarios.
- Añadir `Home` antes de `Cursos` y conservar `Playground`, `Recursos` y `CodeLab`; retirar `Temas` y el CTA redundante del encabezado, mantener el selector de tema y conservar «Explorar cursos» en el hero.
- Mantener en `/playground/` las categorías Ingeniería, Informática y Diseño; añadir cinco secciones ancladas: Interactivos, Proyects_Labs, Desde_Cero, Cheat_Sheets y RoadMaps. Estas secciones solo presentan su título, sin tarjetas de herramientas, enlaces externos ni herramientas interactivas locales.
- Dejar la planificación de herramientas interactivas propias para una fase futura; no integrar ahora las utilidades ni copiar títulos, textos o recursos de LuisLlamas.
- Crear `/recursos/` como página independiente con cuatro anclas-placeholder (`Programing`, `Web`, `Data`, `AI`) con señal `Coming soon`, sin añadir recursos todavía; CodeLab tiene cuatro anclas-placeholder (`Code_Translator`, `SQLoader`, `Sheets_Trainer`, `DAX_Builder`) con señal `Coming soon`, sin implementar herramientas. Recursos se reserva para futuras guías, cheat sheets, roadmaps y datasets relacionados con videos de YouTube sobre cómo recorrer los repositorios.
- Añadir a Home, después de la sección de Playground, una presentación editorial de Recursos con `cody-saludando.svg` grande, sin fondo verde y a la derecha, y todo el texto a la izquierda; debajo, mostrar los cuatro enlaces a las anclas de Recursos como tarjetas independientes en dos columnas, alineadas exactamente al ancho del bloque introductorio y sin la tarjeta/título adicional «Explora por área». Usar los iconos de `public/images/recursos/` en grande al lado izquierdo de cada tarjeta, completos y sin recorte, con el texto agrupado y jerarquizado a la derecha. Separar las secciones con espaciado vertical equivalente a una línea en blanco.
- En la landing, mostrar cuatro destacados en este orden: Excel, SQL, Power BI y Python. Mantener la lógica y el componente de tarjetas ya establecidos, sin cambiar el orden ni los metadatos del catálogo.
- Añadir una cuadrícula isométrica detrás de los iconos en las tarjetas del catálogo y de la landing, restringida al área gráfica y sin cubrir iconos, texto ni superficies externas.
- Mantener en el encabezado el control manual de tema claro/oscuro y la preferencia de sistema/guardada.
- Usar `/branding-identity/header.png` en el hero y ampliar los límites horizontales de la landing para reducir los márgenes vacíos, sin ensanchar el catálogo ni las páginas de lectura.
- Ampliar también los contenedores de las páginas de catálogo de Cursos, Recursos, CodeLab y Playground, con márgenes responsive seguros; definir `header.png` con un máximo de 640 px en escritorio y 360 px en móvil, siempre limitado por el ancho disponible.
- Añadir al layout compartido motivos SVG animados relacionados con código, datos y aprendizaje, como decoración discreta detrás del contenido y compatible con movimiento reducido.

### Fuera de alcance
No implementar herramientas Playground, añadir contenidos a Recursos, enlazar a utilidades de terceros ni inventar temas que no estén en las referencias. La integración de fichas y temarios fuente sí forma parte de este alcance.

# Technical Design

### Implementación actual
El proyecto usa Astro con páginas estáticas en `src/pages/` y `SiteLayout.astro` compartido. `SiteNav.astro` contiene Home, Cursos, Playground, Recursos y CodeLab, además del switch de tema persistente; Playground, Recursos y CodeLab tienen desplegables nativos con destinos de anclas compartidos desde utilidades. «Explorar cursos» se mantiene una sola vez en el hero. `src/pages/index.astro` selecciona los destacados mediante utilidades de `src/utils/course-order.js`; la portada debe mostrar Excel, SQL, Power BI y Python en ese orden sin modificar el orden completo del catálogo. Debajo de destacados se integra `playgroung-home.svg` y cinco enlaces hacia anclas de `/playground/`. Después de ese bloque se muestra una introducción de Recursos con `cody-saludando.svg` y cuatro tarjetas independientes obtenidas de `src/utils/resource-sections.js`, alineadas en dos columnas y enlazadas a `/recursos/`; no se presenta contenido de recursos aún. `/recursos/` presenta cuatro secciones categorizadas con `Coming soon` y sin recursos; `/codelab/` presenta cuatro secciones tituladas con `Coming soon`, sin herramientas. La portada tiene límites horizontales específicos en `src/styles/global.css`; catálogo y secciones independientes/Playground usan `.container` y requieren una variante de ancho limitada a esas páginas.

### Decisiones clave
- Integrar solo referencias de curso que no tengan ficha; derivar módulos desde el índice formal y validar también las viñetas anidadas sin numeración. Asignar `Inteligencia Artificial` al temario de aplicaciones de IA solicitado y mantener Databricks en `Ingeniería de datos y cloud`, tal como indicó el usuario.
- Aplicar `text-transform: uppercase` a los títulos principales mediante estilos compartidos, preservando el contenido semántico original y el orden/jerarquía tipográfica existente.
- Mantener la ruta agrupada `/playground/` y sus tres categorías existentes; añadir cinco anclas con los nombres indicados por el usuario, enlazadas desde Home y un desplegable de encabezado. No añadir inventario, destinos externos ni herramientas locales.
- En CodeLab, compartir los cuatro nombres e identificadores entre la página y el desplegable del encabezado; enlazar a anclas de `/codelab/` y mostrar solo título más `Coming soon`, sin implementar herramientas.
- En Recursos, compartir los cuatro nombres e identificadores entre la página y el desplegable del encabezado; enlazar a anclas de `/recursos/` y mostrar solo título más `Coming soon`, sin añadir recursos.
- Compartir los nombres e identificadores de las cinco opciones entre Home y SiteNav desde una fuente común; usar un `<details>/<summary>` nativo para abrir/cerrar el submenú de Playground con teclado y puntero.
- Usar `src/utils/resource-sections.js` como única fuente de etiquetas y destinos para el menú, `/recursos/` y la vista previa de Home; las tarjetas nuevas llevan a anclas reales con estado `Coming soon`, no a rutas o contenidos inventados.
- Dar a la vista previa una jerarquía editorial asimétrica: todo el mensaje introductorio a la izquierda y `cody-saludando.svg` grande, sobre fondo transparente, a la derecha; debajo, presentar los cuatro accesos como tarjetas independientes en dos columnas, sin una tarjeta/título «Explora por área» ni ilustración secundaria. Mantener el lenguaje visual neobrutalista existente, el contraste de ambos temas y el espacio vertical entre Playground y Recursos.
- Colocar `/branding-identity/playgroung-home.svg` después de las tarjetas destacadas y antes de los enlaces flotantes; evitar copiar texto, marca o recursos de LuisLlamas.
- Crear `/recursos/` como página independiente con cuatro secciones ancladas que reutilizan el estado vacío compartido; en `/codelab/`, reutilizar ese estado en cuatro secciones ancladas sin modelar herramientas ni una colección de contenido.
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
- `src/utils/codelab-sections.js` (nuevo): nombres e identificadores compartidos de las cuatro opciones de CodeLab.
- `src/utils/resource-sections.js` (nuevo): nombres e identificadores compartidos de las cuatro opciones de Recursos.
- `src/pages/index.astro` y `src/styles/global.css`: promo de Playground debajo de destacados, botones enlazados a anclas y menú desplegable responsive; vista previa de Recursos con una introducción ilustrada y cuatro tarjetas enlazadas a anclas, sin un contenedor promocional adicional.
- `src/pages/recursos/index.astro` y `src/pages/codelab/index.astro` (nuevos): Recursos presenta cuatro secciones-ancla y CodeLab sus cuatro secciones-ancla, ambas páginas reutilizan `ComingSoon.astro`.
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
- Comprobar que todas las referencias Markdown de cursos estén cubiertas exactamente una vez, que el índice formal de cada ficha se renderice completo con sus niveles y que cada icono exista y sea único.
- Verificar que la categoría `Inteligencia Artificial` agrupe los cursos con foco explícito en IA, y que los títulos principales se transformen a mayúsculas sin cambiar texto fuente ni etiquetas secundarias.
- Ejecutar `npm test` y `npm run build`; comprobar que se generan `/playground/`, `/recursos/` y `/codelab/`, que la navegación apunta a esas rutas y que el control de tema está disponible.
- Verificar que Playground conserva Ingeniería, Informática y Diseño y añade los cinco encabezados nuevos, sin enlaces externos ni inventario de herramientas.
- Verificar que los cinco enlaces de Home y del submenú coinciden con los cinco anclajes de Playground, conservan literalmente sus etiquetas y no introducen inventario ni destinos externos.
- Confirmar que la sección promocional usa el SVG solicitado después de destacados y que el desplegable se puede activar por teclado y puntero, sin desbordarse en móvil.
- Verificar que Recursos y CodeLab muestran `Coming soon` y no presentan recursos, herramientas ni contenido ficticio.
- Verificar que el desplegable de Recursos y sus cuatro anclas coinciden literalmente: `Programing`, `Web`, `Data` y `AI`; no debe mostrar recursos implementados.
- Verificar que la vista previa de Recursos aparece después de Playground en Home, usa `cody-saludando.svg` ampliado y sin fondo verde a la derecha del texto, presenta los cuatro accesos como tarjetas independientes en dos columnas sin tarjeta/título «Explora por área», enlaza exactamente a `Programing`, `Web`, `Data` y `AI`, y no incluye contenido inventado.
- Verificar que el desplegable de CodeLab y sus cuatro anclas coinciden literalmente: `Code_Translator`, `SQLoader`, `Sheets_Trainer` y `DAX_Builder`; no debe mostrar herramientas implementadas.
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

### ✓ Step 12: Rediseñar el bloque de Playground en Home
El bloque promocional de Home adopta un hero editorial con el SVG animado a la izquierda, texto de escritura animada y CTA a la derecha; debajo, cinco accesos explican brevemente sus destinos existentes.

- Reorganizar `src/pages/index.astro` y `src/styles/global.css` en una composición neobrutalista asimétrica, tomando el hero principal como referencia estructural sin duplicarlo literalmente.
- Presentar `/branding-identity/playgroung-home.svg` a la izquierda; a la derecha, un mensaje breve de aprendizaje experimental con efecto de máquina de escribir, una descripción y el CTA «Ir a Playground» hacia `/playground/`.
- Rediseñar los cinco accesos como botones amplios con iconos SVG propios, etiqueta y descripción breve; conservar sus anclas actuales, su fuente compartida y no insinuar que ya existen herramientas o recursos.
- Mantener foco visible, objetivos táctiles de al menos 44 px, distribución responsive y una alternativa sin animación para `prefers-reduced-motion`.
- Actualizar `test/site-sections.test.js` y `AGENT.md`; ejecutar prueba focalizada, `npm test`, `npm run build` y `git diff --check`, registrando por separado la discrepancia conocida de cobertura de temarios.

### ✓ Step 13: Añadir el menú y las anclas de CodeLab
El encabezado despliega cuatro opciones que llevan a secciones tituladas de `/codelab/`; cada sección conserva el estado `Coming soon` y no implementa herramientas.

- Crear `src/utils/codelab-sections.js` como fuente compartida para etiquetas y slugs.
- Convertir CodeLab en un desplegable nativo accesible de `SiteNav.astro` y enlazar sus opciones directamente a sus destinos de página.
- Añadir a `/codelab/` las anclas `Code_Translator`, `SQLoader`, `Sheets_Trainer` y `DAX_Builder`, cada una con `Coming soon`.
- Actualizar `test/site-sections.test.js` y `AGENT.md`; prueba enfocada: 15/15, build: 3.075 páginas, `git diff --check`: correcto.

### ✓ Step 14: Añadir el menú y las anclas de Recursos
El encabezado despliega `Programing`, `Web`, `Data` y `AI`, enlazados a secciones tituladas de `/recursos/`; cada sección conserva `Coming soon` sin añadir recursos.

- Crear `src/utils/resource-sections.js` como fuente compartida para etiquetas y slugs.
- Convertir Recursos en un desplegable nativo accesible de `SiteNav.astro` y enlazar sus opciones directamente a anclas de `/recursos/`.
- Añadir a `/recursos/` las cuatro secciones tituladas `Programing`, `Web`, `Data` y `AI`, cada una con `Coming soon`.
- Actualizar `test/site-sections.test.js` y `AGENT.md`; prueba enfocada: 15/15, `npm run build`: 3.075 páginas, HTML estático con cuatro destinos confirmados y `git diff --check`: correcto (avisos LF/CRLF).

### ✓ Step 15: Cambiar los iconos y compactar los accesos de Playground en Home
Los cinco botones usan los PNG de `public/images/playground-button` y ocupan un poco menos sin perder objetivos táctiles accesibles.

- Sustituir los SVG inline de los cinco accesos en `src/pages/index.astro` por `pg-interactivos-icon.png`, `pg-proyect-lab-icon.png`, `desde-cero.png`, `cheatsheets.png` y `roadmaps.png`, en el orden de las secciones.
- Ajustar el tamaño de los botones en `src/styles/global.css` de forma moderada y conservar una altura objetivo de al menos 44 px, también en móvil.
- Actualizar `test/site-sections.test.js` y `AGENT.md` para comprobar los assets y el tamaño accesible.
- Ejecutar la prueba enfocada, `npm run build` y `git diff --check`.

### ✓ Step 16: Corregir contraste de textos en hover del tema oscuro
Los textos interactivos siguen siendo legibles sobre sus superficies durante hover en todas las páginas, sin cambiar el tema claro ni combinaciones de marca que ya cumplen contraste.

- Revisar en `src/styles/global.css` los estados hover y sus fondos/textos para la paleta oscura y corregir solo las parejas insuficientes.
- Añadir regresiones que protejan los estados corregidos y sus contrastes mínimos de texto normal.
- Actualizar `AGENT.md` y ejecutar pruebas focalizadas, `npm test`, `npm run build` y `git diff --check`; distinguir fallos previos de cobertura de cursos.

### ✓ Step 17: Corregir la composición de los accesos de Playground en Home
Los cinco PNG quedan sin placas lima propias, alineados a la izquierda dentro de sus botones y con una huella vertical más compacta.

- Retirar el fondo lima, el borde y el padding que enmarcan cada PNG en `src/styles/global.css`, sin alterar los colores internos del recurso.
- Mantener cada icono dentro de la tarjeta principal del enlace, alineado a la izquierda junto a la etiqueta; conservar descripción, flecha, foco y hover.
- Reducir la altura vertical de los botones en escritorio y móvil sin bajar del objetivo táctil de 44 px.
- Ajustar `test/site-sections.test.js` para proteger la composición, el tamaño y los cinco recursos.
- Sincronizar `AGENT.md`; `test/site-sections.test.js`: 15/15; `npm run build`: 3.075 páginas; `git diff --check`: correcto (avisos LF/CRLF).

### ✓ Step 18: Aumentar los iconos de los accesos de Playground en Home
Los cinco PNG se muestran a 112 × 112 px, ocupando mejor el espacio disponible sin cambiar la estructura ni el contenido de los botones.

- Ampliar `.home-playground__icon` y la columna correspondiente de `src/styles/global.css` a 112 px, conservando `object-fit: contain`, alineación izquierda y ausencia de placas individuales.
- Actualizar `test/site-sections.test.js` para comprobar el nuevo tamaño y mantener la cobertura de los cinco PNG.
- Sincronizar `AGENT.md`; `test/site-sections.test.js`: 15/15; `git diff --check`: correcto (avisos LF/CRLF).

### ✓ Step 19: Resumir las descripciones de los accesos de Playground
Los cinco botones de Home conservan mensajes descriptivos y muestran frases más breves para reducir los saltos de línea.

- Acortar en `src/utils/playground-sections.js` las descripciones compartidas de los cinco destinos sin cambiar sus etiquetas, slugs ni iconos.
- Ajustar `test/site-sections.test.js` para verificar el texto y su límite de longitud.
- Sincronizar `AGENT.md`; `test/site-sections.test.js`: 15/15; `git diff --check`: correcto (avisos LF/CRLF).

### ✓ Step 20: Integrar los nuevos temarios y la categoría de Inteligencia Artificial
Las referencias nuevas tienen fichas e índices navegables completos, iconos dedicados y una categoría de Inteligencia Artificial para el curso nuevo de aplicaciones de IA; Databricks conserva Ingeniería de datos y cloud.

- Revisar cada referencia Markdown sin ficha y determinar sus módulos a partir de su sección formal de índice, conservando temas, subtemas y orden.
- Crear las fichas que falten con iconos únicos existentes; añadir la categoría `Inteligencia Artificial` al orden y presentación del catálogo cuando corresponda.
- Extender la prueba de cobertura para exigir que cada referencia de curso tenga una ficha, comparar los temas y la jerarquía completos y validar iconos no duplicados.
- Actualizar `AGENT.md`; ejecutar pruebas enfocadas, `npm test`, `npm run build` y `git diff --check`, separando cualquier deuda previa ajena al cambio.

### ✓ Step 21: Mostrar los títulos principales en mayúsculas y corregir la ficha de IA
Los títulos principales se presentan en mayúsculas en todas las rutas; Databricks permanece en Ingeniería de datos y cloud y la ficha de IA usa el título solicitado.

- Aplicar la transformación visual de mayúsculas a los `h1` mediante una regla global compartida, sin cambiar texto fuente, títulos secundarios ni otros elementos.
- Mantener Databricks en `Ingeniería de datos y cloud` y cambiar el título de la ficha nueva a `Fundamentos-en-ingenieria-en-Inteligencia-Artificial`.
- Añadir una regresión que confirme el alcance global en las plantillas y páginas principales.
- Actualizar `AGENT.md`; ejecutar pruebas enfocadas, `npm test`, `npm run build` y `git diff --check`.

### ✓ Step 22: Añadir una vista previa de Recursos a Home
Home presenta Recursos inmediatamente después de Playground, con una introducción visual y cuatro accesos a las anclas existentes de `/recursos/`, sin añadir contenido real todavía.

- Revisar `src/pages/index.astro`, `src/styles/global.css`, `src/utils/resource-sections.js`, `src/pages/recursos/index.astro`, `test/site-sections.test.js` y `AGENT.md` antes de implementar.
- Crear una composición editorial responsive con `cudy-recursos.png`, un título invitando a encontrar recursos para estudiar, practicar y construir, y `cody-welcome.png` como ilustración complementaria.
- Renderizar cuatro tarjetas/enlaces desde `resource-sections.js` con los nombres y destinos exactos `Programing`, `Web`, `Data` y `AI`; cada destino mantiene su `Coming soon` actual.
- Separar Playground y Recursos con un ritmo vertical claro equivalente al espacio solicitado; mantener el estilo neobrutalista, ambos temas, foco visible y objetivos táctiles de al menos 44 px.
- Añadir regresiones de orden, assets, destinos y ausencia de recursos ficticios; actualizar `AGENT.md`; ejecutar prueba enfocada, `npm run build` y `git diff --check`.

### ✓ Step 23: Reubicar la ilustración principal de Recursos en Home
La tarjeta de introducción muestra `cody-saludando.svg` ampliado y sin fondo verde a la derecha, con todo el texto a la izquierda; `cody-welcome.png` y los cuatro accesos permanecen sin cambios.

- Cambiar en `src/pages/index.astro` el asset de la tarjeta y ordenar el texto antes de la ilustración.
- Ajustar `src/styles/global.css` para ubicar texto a la izquierda e ilustración ampliada, sin relleno verde, a la derecha en escritorio y conservar un apilado responsive claro sin desbordamientos.
- Actualizar `test/site-sections.test.js` y `AGENT.md` para comprobar el asset y la distribución.
- `test/site-sections.test.js`: 16/16; `npm run build`: 5.224 páginas y `cody-saludando.svg` presente en `dist`; `git diff --check`: sin errores de whitespace (avisos LF/CRLF).

### ✓ Step 24: Simplificar la vista previa de Recursos en Home
La tarjeta promocional «Explora por área» desaparece; los cuatro destinos de Recursos quedan como tarjetas independientes en dos columnas, debajo de la introducción y con una composición equivalente a `/recursos/`.

- En `src/pages/index.astro`, retirar el bloque de encabezado «UN LUGAR PARA CADA IDEA / Explora por área», su ilustración `cody-welcome.png` y el contenedor que daba apariencia de tarjeta a toda la lista; mantener `cody-saludando.svg`, las cuatro etiquetas, estados y destinos.
- En `src/styles/global.css`, presentar los cuatro enlaces como tarjetas independientes de dos columnas, alineadas a la izquierda y a la derecha, inspiradas en `.resource-section`; apilarlas en una columna en móvil y preservar foco, estados hover y márgenes.
- Actualizar `test/site-sections.test.js` y `AGENT.md` para comprobar ausencia del contenedor promocional y la estructura responsive de tarjetas.
- `test/site-sections.test.js`: 16/16; `npm run build`: 5.224 páginas; `git diff --check`: código 0, con avisos de conversión LF/CRLF.

### ✓ Step 25: Añadir iconos grandes a las tarjetas de Recursos en Home
Los cuatro accesos mantienen tarjetas más bajas que la versión inicial de 208 px, alineadas en conjunto al mismo ancho del bloque introductorio. Cada icono completo domina el lateral izquierdo sin clipping ni escala que lo corte; el nombre y `Coming soon` forman un grupo claro a la derecha.

- Asignar `programacion.png`, `web.png`, `data.png` y `ai.png` a `Programing`, `Web`, `Data` y `AI`, respectivamente.
- Actualizar `src/pages/index.astro` para renderizar los iconos dentro de cada tarjeta, mantener sus anclas y estados, ofrecer atributos accesibles adecuados y usar una clase de contenido propia que no altere el bloque introductorio con la mascota.
- Ajustar `src/styles/global.css` para alinear la lista al ancho completo del bloque introductorio, mantener las tarjetas de menor altura, colocar el icono grande a la izquierda con `object-fit: contain` y sin transformaciones/recortes, y agrupar nombre/estado a la derecha con jerarquía legible; conservar móvil, ambos temas, hover y foco.
- Actualizar `test/site-sections.test.js` y `AGENT.md`; `test/site-sections.test.js`: 16/16; `npm run build`: 5.224 páginas y cuatro PNG presentes en `dist/images/recursos/`; `git diff --check`: código 0, con avisos de conversión LF/CRLF.