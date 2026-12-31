# Temario Completo: Aprendiendo TypeScript (Mejora tus habilidades de desarrollo web con JavaScript con tipos seguros)

> **Fuente:** *Learning TypeScript: Enhance Your Web Development Skills Using Type-Safe JavaScript* (Josh Goldberg, O'Reilly, 1.ª edición, junio de 2022), 425 páginas en el PDF. El temario sigue la estructura de marcadores (índice) del PDF; los títulos están redactados en español con mis propias palabras. Las palabras reservadas, opciones de configuración y nombres de herramientas (`keyof`, `strict`, `tsc`, `DefinitelyTyped`, etc.) se mantienen en inglés porque así se usan en el código.
>
> **Pág. PDF** indica la página del archivo PDF donde empieza cada capítulo. **No coincide con la numeración impresa del libro.**
>
> **Partes:** las 4 partes de este temario son las del propio libro (Conceptos, Características, Uso y Crédito extra).
>
> **Relación con tu ruta de cursos (inferencia mía):** es un curso posterior a JavaScript; presupone que ya sabes programar en JavaScript, algo que cubriría el temario de *JavaScript: The Definitive Guide* que hicimos antes.

---

## 1. Mapa de Ruta (Diagrama en Texto Plano)

```text
[TYPESCRIPT — de JavaScript a un código con tipos seguros]
        │
        ▼
╔═ PARTE I · CONCEPTOS ═╗
  [Cap. 1  De JavaScript a TypeScript]
        ▼
  [Cap. 2  El sistema de tipos]
        ▼
  [Cap. 3  Uniones y literales]
        ▼
  [Cap. 4  Objetos]
╚═══════════════════════╝
        │
        ▼
╔═ PARTE II · CARACTERÍSTICAS ═╗
  [Cap. 5  Funciones]
        ▼
  [Cap. 6  Arreglos]
        ▼
  [Cap. 7  Interfaces]
        ▼
  [Cap. 8  Clases]
        ▼
  [Cap. 9  Modificadores de tipo]
        ▼
  [Cap. 10 Genéricos]
╚══════════════════════════════╝
        │
        ▼
╔═ PARTE III · USO ═╗
  [Cap. 11 Archivos de declaración]
        ▼
  [Cap. 12 Usar las funciones del IDE]
        ▼
  [Cap. 13 Opciones de configuración]
╚═══════════════════╝
        │
        ▼
╔═ PARTE IV · CRÉDITO EXTRA ═╗
  [Cap. 14 Extensiones de sintaxis]
        ▼
  [Cap. 15 Operaciones de tipos]
╚════════════════════════════╝
```

---

## 2. Índice Decimal Completo

### Material preliminar
* **0.1** Prefacio *(pág. PDF 11)*
  * **0.1.1** A quién va dirigido el libro
  * **0.1.2** Por qué se escribió
  * **0.1.3** Cómo navegar el libro
    * **0.1.3.1** Ejemplos y proyectos
  * **0.1.4** Convenciones usadas en el libro
  * **0.1.5** Uso del código de ejemplo

---

# PARTE I — CONCEPTOS *(pág. PDF 20)*

### Capítulo 1: DE JAVASCRIPT A TYPESCRIPT *(pág. PDF 21)*
* **1.1** Historia de JavaScript
* **1.2** Los puntos débiles de JavaScript «puro»
  * **1.2.1** Una libertad costosa
  * **1.2.2** Documentación laxa
  * **1.2.3** Herramientas de desarrollo más débiles
* **1.3** ¡TypeScript!
* **1.4** Primeros pasos en el TypeScript Playground
  * **1.4.1** TypeScript en acción
  * **1.4.2** Libertad a través de la restricción
  * **1.4.3** Documentación precisa
  * **1.4.4** Herramientas de desarrollo más potentes
  * **1.4.5** Compilación de la sintaxis
* **1.5** Primeros pasos en local
  * **1.5.1** Ejecutarlo en local
  * **1.5.2** Funciones del editor
* **1.6** Lo que TypeScript no es
  * **1.6.1** Un remedio para el mal código
  * **1.6.2** Extensiones de JavaScript (en su mayoría)
  * **1.6.3** Más lento que JavaScript
  * **1.6.4** Algo que ya terminó de evolucionar
* **1.7** Resumen

### Capítulo 2: EL SISTEMA DE TIPOS *(pág. PDF 38)*
* **2.1** Qué hay en un tipo
  * **2.1.1** Sistemas de tipos
  * **2.1.2** Clases de errores
* **2.2** Asignabilidad
  * **2.2.1** Entender los errores de asignabilidad
* **2.3** Anotaciones de tipo
  * **2.3.1** Anotaciones de tipo innecesarias
* **2.4** Formas de los tipos (type shapes)
  * **2.4.1** Módulos
* **2.5** Resumen

### Capítulo 3: UNIONES Y LITERALES *(pág. PDF 53)*
* **3.1** Tipos unión
  * **3.1.1** Declarar tipos unión
  * **3.1.2** Propiedades de una unión
* **3.2** Narrowing (estrechamiento de tipos)
  * **3.2.1** Estrechamiento por asignación
  * **3.2.2** Comprobaciones condicionales
  * **3.2.3** Comprobaciones con `typeof`
* **3.3** Tipos literales
  * **3.3.1** Asignabilidad de literales
* **3.4** Comprobación estricta de nulos (strict null checking)
  * **3.4.1** El error del billón de dólares
  * **3.4.2** Estrechamiento por veracidad (truthiness)
  * **3.4.3** Variables sin valor inicial
* **3.5** Alias de tipo (type aliases)
  * **3.5.1** Los alias de tipo no son JavaScript
  * **3.5.2** Combinar alias de tipo
* **3.6** Resumen

### Capítulo 4: OBJETOS *(pág. PDF 70)*
* **4.1** Tipos de objeto
  * **4.1.1** Declarar tipos de objeto
  * **4.1.2** Tipos de objeto con alias
* **4.2** Tipado estructural
  * **4.2.1** Comprobación de uso
  * **4.2.2** Comprobación de propiedades en exceso
  * **4.2.3** Tipos de objeto anidados
  * **4.2.4** Propiedades opcionales
* **4.3** Uniones de tipos de objeto
  * **4.3.1** Uniones de tipos de objeto inferidas
  * **4.3.2** Uniones de tipos de objeto explícitas
  * **4.3.3** Estrechar tipos de objeto
  * **4.3.4** Uniones discriminadas
* **4.4** Tipos intersección
  * **4.4.1** Peligros de los tipos intersección
* **4.5** Resumen

---

# PARTE II — CARACTERÍSTICAS *(pág. PDF 90)*

### Capítulo 5: FUNCIONES *(pág. PDF 91)*
* **5.1** Parámetros de función
  * **5.1.1** Parámetros requeridos
  * **5.1.2** Parámetros opcionales
  * **5.1.3** Parámetros por defecto
  * **5.1.4** Parámetros rest
* **5.2** Tipos de retorno
  * **5.2.1** Tipos de retorno explícitos
* **5.3** Tipos de función
  * **5.3.1** Paréntesis en los tipos de función
  * **5.3.2** Inferencia de tipos de parámetros
  * **5.3.3** Alias de tipos de función
* **5.4** Más tipos de retorno
  * **5.4.1** Retornos `void`
  * **5.4.2** Retornos `never`
* **5.5** Sobrecarga de funciones (overloads)
  * **5.5.1** Compatibilidad de firmas de llamada
* **5.6** Resumen

### Capítulo 6: ARREGLOS *(pág. PDF 109)*
* **6.1** Tipos de arreglo
  * **6.1.1** Arreglos y tipos de función
  * **6.1.2** Arreglos de tipo unión
  * **6.1.3** Arreglos `any` evolutivos
  * **6.1.4** Arreglos multidimensionales
* **6.2** Miembros de un arreglo
  * **6.2.1** Advertencia: miembros no sólidos (unsound)
* **6.3** Spreads y rests
  * **6.3.1** Spreads
  * **6.3.2** Aplicar spread a parámetros rest
* **6.4** Tuplas
  * **6.4.1** Asignabilidad de tuplas
  * **6.4.2** Inferencias de tuplas
* **6.5** Resumen

### Capítulo 7: INTERFACES *(pág. PDF 124)*
* **7.1** Alias de tipo frente a interfaces
* **7.2** Tipos de propiedades
  * **7.2.1** Propiedades opcionales
  * **7.2.2** Propiedades de solo lectura
  * **7.2.3** Funciones y métodos
  * **7.2.4** Firmas de llamada (call signatures)
  * **7.2.5** Firmas de índice (index signatures)
  * **7.2.6** Interfaces anidadas
* **7.3** Extensión de interfaces
  * **7.3.1** Propiedades sobrescritas
  * **7.3.2** Extender múltiples interfaces
* **7.4** Fusión de interfaces (merging)
  * **7.4.1** Conflictos de nombres de miembros
* **7.5** Resumen

### Capítulo 8: CLASES *(pág. PDF 143)*
* **8.1** Métodos de clase
* **8.2** Propiedades de clase
  * **8.2.1** Propiedades de función
  * **8.2.2** Comprobación de inicialización
  * **8.2.3** Propiedades opcionales
  * **8.2.4** Propiedades de solo lectura
* **8.3** Clases como tipos
* **8.4** Clases e interfaces
  * **8.4.1** Implementar múltiples interfaces
* **8.5** Extender una clase
  * **8.5.1** Asignabilidad en la extensión
  * **8.5.2** Constructores sobrescritos
  * **8.5.3** Métodos sobrescritos
  * **8.5.4** Propiedades sobrescritas
* **8.6** Clases abstractas
* **8.7** Visibilidad de miembros
  * **8.7.1** Modificadores de campos estáticos
* **8.8** Resumen

### Capítulo 9: MODIFICADORES DE TIPO *(pág. PDF 170)*
* **9.1** Tipos superiores (top types)
  * **9.1.1** `any`, otra vez
  * **9.1.2** `unknown`
* **9.2** Predicados de tipo (type predicates)
* **9.3** Operadores de tipo
  * **9.3.1** `keyof`
  * **9.3.2** `typeof`
* **9.4** Aserciones de tipo (type assertions)
  * **9.4.1** Asertar el tipo de errores capturados
  * **9.4.2** Aserciones de no nulo
  * **9.4.3** Salvedades de las aserciones de tipo
* **9.5** Aserciones `const`
  * **9.5.1** De literales a primitivos
  * **9.5.2** Objetos de solo lectura
* **9.6** Resumen

### Capítulo 10: GENÉRICOS *(pág. PDF 191)*
* **10.1** Funciones genéricas
  * **10.1.1** Tipos de llamada genérica explícitos
  * **10.1.2** Múltiples parámetros de tipo en una función
* **10.2** Interfaces genéricas
  * **10.2.1** Tipos de interfaz genérica inferidos
* **10.3** Clases genéricas
  * **10.3.1** Tipos de clase genérica explícitos
  * **10.3.2** Extender clases genéricas
  * **10.3.3** Implementar interfaces genéricas
  * **10.3.4** Genéricos en métodos
  * **10.3.5** Genéricos en miembros estáticos
* **10.4** Alias de tipo genéricos
  * **10.4.1** Uniones discriminadas genéricas
* **10.5** Modificadores de genéricos
  * **10.5.1** Valores por defecto de genéricos
* **10.6** Tipos genéricos restringidos
  * **10.6.1** `keyof` y parámetros de tipo restringidos
* **10.7** Promesas (`Promise`)
  * **10.7.1** Crear promesas
  * **10.7.2** Funciones `async`
* **10.8** Usar bien los genéricos
  * **10.8.1** La regla de oro de los genéricos
  * **10.8.2** Convenciones de nombres para genéricos
* **10.9** Resumen

---

# PARTE III — USO *(pág. PDF 219)*

### Capítulo 11: ARCHIVOS DE DECLARACIÓN *(pág. PDF 220)*
* **11.1** Archivos de declaración
* **11.2** Declarar valores en tiempo de ejecución
  * **11.2.1** Valores globales
  * **11.2.2** Fusión de interfaces globales
  * **11.2.3** Aumentos globales (global augmentations)
* **11.3** Declaraciones incluidas por defecto
  * **11.3.1** Declaraciones de biblioteca
  * **11.3.2** Declaraciones del DOM
* **11.4** Declaraciones de módulos
  * **11.4.1** Declaraciones de módulo con comodín
* **11.5** Tipos de paquetes
  * **11.5.1** `declaration`
  * **11.5.2** Tipos de paquetes de dependencias
  * **11.5.3** Exponer los tipos de un paquete
* **11.6** DefinitelyTyped
  * **11.6.1** Disponibilidad de tipos
* **11.7** Resumen

### Capítulo 12: USAR LAS FUNCIONES DEL IDE *(pág. PDF 240)*
* **12.1** Navegar por el código
  * **12.1.1** Buscar definiciones
  * **12.1.2** Buscar referencias
  * **12.1.3** Buscar implementaciones
* **12.2** Escribir código
  * **12.2.1** Autocompletar nombres
  * **12.2.2** Actualización automática de importaciones
  * **12.2.3** Acciones de código (code actions)
* **12.3** Trabajar eficazmente con los errores
  * **12.3.1** Errores del servicio de lenguaje (language service)
* **12.4** Resumen

### Capítulo 13: OPCIONES DE CONFIGURACIÓN *(pág. PDF 260)*
* **13.1** Opciones de `tsc`
  * **13.1.1** Modo «pretty»
  * **13.1.2** Modo watch
* **13.2** Archivos TSConfig
  * **13.2.1** `tsc --init`
  * **13.2.2** Línea de comandos frente a configuración
* **13.3** Inclusión de archivos
  * **13.3.1** `include`
  * **13.3.2** `exclude`
* **13.4** Extensiones alternativas
  * **13.4.1** Sintaxis JSX
  * **13.4.2** `resolveJsonModule`
* **13.5** Emisión (emit)
  * **13.5.1** `outDir`
  * **13.5.2** `target`
  * **13.5.3** Emitir declaraciones
  * **13.5.4** Mapas de código fuente (source maps)
  * **13.5.5** `noEmit`
* **13.6** Comprobación de tipos
  * **13.6.1** `lib`
  * **13.6.2** `skipLibCheck`
  * **13.6.3** Modo estricto (`strict`)
* **13.7** Módulos
  * **13.7.1** `module`
  * **13.7.2** `moduleResolution`
  * **13.7.3** Interoperabilidad con CommonJS
  * **13.7.4** `isolatedModules`
* **13.8** JavaScript
  * **13.8.1** `allowJs`
  * **13.8.2** `checkJs`
  * **13.8.3** Soporte de JSDoc
* **13.9** Extensiones de configuración
  * **13.9.1** `extends`
  * **13.9.2** Configuraciones base
* **13.10** Referencias de proyecto (project references)
  * **13.10.1** `composite`
  * **13.10.2** `references`
  * **13.10.3** Modo build
* **13.11** Resumen

---

# PARTE IV — CRÉDITO EXTRA *(pág. PDF 308)*

### Capítulo 14: EXTENSIONES DE SINTAXIS *(pág. PDF 309)*
* **14.1** Propiedades de parámetros de clase
* **14.2** Decoradores experimentales
* **14.3** Enumeraciones (`enum`)
  * **14.3.1** Valores numéricos automáticos
  * **14.3.2** Enumeraciones con valores de cadena
  * **14.3.3** Enumeraciones `const`
* **14.4** Espacios de nombres (`namespace`)
  * **14.4.1** Exportaciones de un namespace
  * **14.4.2** Namespaces anidados
  * **14.4.3** Namespaces en definiciones de tipos
  * **14.4.4** Preferir módulos sobre namespaces
* **14.5** Importaciones y exportaciones solo de tipos
* **14.6** Resumen

### Capítulo 15: OPERACIONES DE TIPOS *(pág. PDF 331)*
* **15.1** Tipos mapeados (mapped types)
  * **15.1.1** Tipos mapeados a partir de tipos
  * **15.1.2** Cambiar modificadores
  * **15.1.3** Tipos mapeados genéricos
* **15.2** Tipos condicionales
  * **15.2.1** Tipos condicionales genéricos
  * **15.2.2** Distributividad de tipos
  * **15.2.3** Tipos inferidos
  * **15.2.4** Tipos condicionales mapeados
* **15.3** `never`
  * **15.3.1** `never` con intersecciones y uniones
  * **15.3.2** `never` con tipos condicionales
  * **15.3.3** `never` con tipos mapeados
* **15.4** Tipos de plantilla literal (template literal types)
  * **15.4.1** Tipos intrínsecos de manipulación de cadenas
  * **15.4.2** Claves con plantilla literal
  * **15.4.3** Remapear claves de tipos mapeados
* **15.5** Operaciones de tipos y complejidad
* **15.6** Resumen

### Material final
* **16.1** Glosario *(pág. PDF 355)*

---

## 3. Propuesta de ritmo (mía, no viene del libro)

| Parte | Capítulos | Duración sugerida | Práctica sugerida |
|---|---|---|---|
| **I. Conceptos** | 1–4 | 4 semanas | Migrar un script pequeño de JavaScript a TypeScript y anotar el motivo de cada error que el compilador detecte. |
| **II. Características** | 5–10 | 8 semanas | Modelar un dominio simple (por ejemplo, un inventario) con interfaces, clases, uniones discriminadas y genéricos. |
| **III. Uso** | 11–13 | 4 semanas | Configurar un proyecto nuevo con `tsconfig.json` en modo estricto y tipar una dependencia sin tipos. |
| **IV. Crédito extra** | 14–15 | 3 semanas | Escribir tres tipos utilitarios propios con tipos mapeados y condicionales. |

Total aproximado: **~19 semanas** a ritmo de 5–8 h/semana. Para un curso introductorio, las Partes I y II y el capítulo 13 son el núcleo; la Parte IV puede quedar como opcional.

---

## 4. Notas de fidelidad (qué es verificado y qué es inferido)

1. **Fuente de la estructura:** este PDF trae **marcadores integrados** con los 15 capítulos, las 4 partes y todos sus subapartados; los niveles de jerarquía vienen del archivo, no de mi inferencia. Incluí todas las secciones. No incluí el índice alfabético (PDF pág. 369), la biografía del autor, los elogios de los lectores, ni los agradecimientos y datos de contacto del prefacio. El glosario figura en los marcadores sin subapartados.
2. **Páginas PDF, no impresas:** las páginas indicadas son las del archivo PDF (425 en total) y no coinciden con la numeración impresa del libro.
3. **Páginas con poco texto:** 11 páginas tenían muy poco texto extraíble. Las revisé en una hoja de contacto: la 1 es la portada, la 7 la portadilla, la 10 la dedicatoria, las 20, 90 y 219 las portadas de las Partes I, II y III, la 259 una página de cierre de capítulo con un chiste, la 268 una página con un párrafo corto y la 423 una página en blanco. **Las páginas 269 y 291 son tablas** (Tabla 13-1, entradas y salidas de la opción `jsx`; Tabla 13-2, formas comunes de exportar módulos en JavaScript y ECMAScript) cuyo texto se extrae como letras sueltas en vertical; en la revisión solo vi el título de cada tabla, **no leí su contenido**. No afecta al temario, pero no sé qué filas contienen.
4. **Alcance de la lectura:** solo leí los marcadores, las páginas de créditos y las páginas con poco texto. **No leí el contenido interno de los capítulos**, por lo que este temario describe qué cubre el libro, no el detalle de cada sección.
5. **Vigencia:** es la 1.ª edición (junio de 2022). TypeScript se actualiza con frecuencia, y algunas opciones de configuración y funciones (por ejemplo los decoradores «experimentales» o `moduleResolution`) pueden haber cambiado desde entonces; verifica la vigencia antes de basar un curso en él.
6. **Procedencia del archivo:** las páginas del PDF llevan la marca «OceanofPDF.com», es decir, el archivo viene de un sitio de terceros y no del editor. Si vas a referenciar el libro en un curso o en tu blog, conviene citar y enlazar la edición oficial de O'Reilly.
7. **Derechos de autor:** la página de créditos dice «Copyright © 2022 Josh Goldberg. All rights reserved.» (O'Reilly). Los títulos están redactados con mis palabras, pero si vas a **publicar** este temario o usarlo en un curso comercial, conviene que verifiques que no infrinja los términos de uso. Esto no es asesoría legal.
8. **Las duraciones, las prácticas y la relación con tu ruta de cursos** son decisiones o inferencias mías; no vienen del libro.
