# Temario Completo: JavaScript, la Guía Definitiva (7.ª edición)

> **Fuente:** *JavaScript: The Definitive Guide*, 7.ª edición (David Flanagan, O'Reilly, mayo de 2020), 707 páginas en el PDF. El temario sigue la estructura de marcadores (índice) del PDF; los títulos están redactados en español con mis propias palabras. Las palabras reservadas, métodos, APIs y nombres de herramientas (`let`, `Promise`, `fetch()`, `ESLint`, etc.) se mantienen en inglés porque así se usan en el código.
>
> **Pág. PDF** indica la página del archivo PDF donde empieza cada capítulo. **No coincide con la numeración impresa del libro.**
>
> **Agrupación en partes:** el libro **no** está dividido en partes. Las 5 partes de este temario son una agrupación mía para dar secuencia de estudio.
>
> **Relación con tu ruta de cursos (inferencia mía):** no pertenece al roadmap DA+BI; funciona como un curso aparte de desarrollo web y de JavaScript del lado del servidor.

---

## 1. Mapa de Ruta (Diagrama en Texto Plano)

```text
[JAVASCRIPT — del lenguaje al navegador y al servidor]
        │
        ▼
╔═ PARTE A · EL NÚCLEO DEL LENGUAJE ═╗
  [Cap. 1  Introducción a JavaScript]
        ▼
  [Cap. 2  Estructura léxica]
        ▼
  [Cap. 3  Tipos, valores y variables]
        ▼
  [Cap. 4  Expresiones y operadores]
        ▼
  [Cap. 5  Sentencias]
╚═════════════════════════════════════╝
        │
        ▼
╔═ PARTE B · OBJETOS, FUNCIONES Y ORGANIZACIÓN DEL CÓDIGO ═╗
  [Cap. 6  Objetos]
        ▼
  [Cap. 7  Arreglos]
        ▼
  [Cap. 8  Funciones]
        ▼
  [Cap. 9  Clases]
        ▼
  [Cap. 10 Módulos]
╚═══════════════════════════════════════════════════════════╝
        │
        ▼
╔═ PARTE C · BIBLIOTECA ESTÁNDAR Y TEMAS AVANZADOS ═╗
  [Cap. 11 La biblioteca estándar]
        ▼
  [Cap. 12 Iteradores y generadores]
        ▼
  [Cap. 13 JavaScript asíncrono]
        ▼
  [Cap. 14 Metaprogramación]
╚═══════════════════════════════════════════════════╝
        │
        ▼
╔═ PARTE D · PLATAFORMAS DE EJECUCIÓN ═╗
  [Cap. 15 JavaScript en navegadores web]
        ▼
  [Cap. 16 JavaScript del lado del servidor con Node]
╚══════════════════════════════════════╝
        │
        ▼
╔═ PARTE E · HERRAMIENTAS ═╗
  [Cap. 17 Herramientas y extensiones de JavaScript]
╚══════════════════════════╝
```

---

## 2. Índice Decimal Completo

### Material preliminar
* **0.1** Prefacio *(pág. PDF 15)*
  * **0.1.1** Convenciones usadas en el libro
  * **0.1.2** Código de ejemplo

---

# PARTE A — EL NÚCLEO DEL LENGUAJE

### Capítulo 1: INTRODUCCIÓN A JAVASCRIPT *(pág. PDF 19)*
* **1.1** Explorando JavaScript
* **1.2** Hola Mundo
* **1.3** Un recorrido por JavaScript
* **1.4** Ejemplo: histogramas de frecuencia de caracteres
* **1.5** Resumen

### Capítulo 2: ESTRUCTURA LÉXICA *(pág. PDF 33)*
* **2.1** El texto de un programa JavaScript
* **2.2** Comentarios
* **2.3** Literales
* **2.4** Identificadores y palabras reservadas
  * **2.4.1** Palabras reservadas
* **2.5** Unicode
  * **2.5.1** Secuencias de escape Unicode
  * **2.5.2** Normalización Unicode
* **2.6** Puntos y coma opcionales
* **2.7** Resumen

### Capítulo 3: TIPOS, VALORES Y VARIABLES *(pág. PDF 41)*
* **3.1** Visión general y definiciones
* **3.2** Números
  * **3.2.1** Literales enteros
  * **3.2.2** Literales de punto flotante
  * **3.2.3** Aritmética en JavaScript
  * **3.2.4** Punto flotante binario y errores de redondeo
  * **3.2.5** Enteros de precisión arbitraria con `BigInt`
  * **3.2.6** Fechas y horas
* **3.3** Texto
  * **3.3.1** Literales de cadena
  * **3.3.2** Secuencias de escape en cadenas
  * **3.3.3** Trabajar con cadenas
  * **3.3.4** Template literals (plantillas de texto)
  * **3.3.5** Coincidencia de patrones
* **3.4** Valores booleanos
* **3.5** `null` y `undefined`
* **3.6** Símbolos (`Symbol`)
* **3.7** El objeto global
* **3.8** Valores primitivos inmutables y referencias a objetos mutables
* **3.9** Conversiones de tipo
  * **3.9.1** Conversiones e igualdad
  * **3.9.2** Conversiones explícitas
  * **3.9.3** Conversiones de objeto a primitivo
* **3.10** Declaración y asignación de variables
  * **3.10.1** Declaraciones con `let` y `const`
  * **3.10.2** Declaraciones con `var`
  * **3.10.3** Asignación por desestructuración
* **3.11** Resumen

### Capítulo 4: EXPRESIONES Y OPERADORES *(pág. PDF 79)*
* **4.1** Expresiones primarias
* **4.2** Inicializadores de objetos y arreglos
* **4.3** Expresiones de definición de funciones
* **4.4** Expresiones de acceso a propiedades
  * **4.4.1** Acceso condicional a propiedades
* **4.5** Expresiones de invocación
  * **4.5.1** Invocación condicional
* **4.6** Expresiones de creación de objetos
* **4.7** Visión general de los operadores
  * **4.7.1** Número de operandos
  * **4.7.2** Tipo del operando y del resultado
  * **4.7.3** Efectos secundarios de los operadores
  * **4.7.4** Precedencia de operadores
  * **4.7.5** Asociatividad de operadores
  * **4.7.6** Orden de evaluación
* **4.8** Expresiones aritméticas
  * **4.8.1** El operador `+`
  * **4.8.2** Operadores aritméticos unarios
  * **4.8.3** Operadores bit a bit
* **4.9** Expresiones relacionales
  * **4.9.1** Operadores de igualdad y desigualdad
  * **4.9.2** Operadores de comparación
  * **4.9.3** El operador `in`
  * **4.9.4** El operador `instanceof`
* **4.10** Expresiones lógicas
  * **4.10.1** AND lógico (`&&`)
  * **4.10.2** OR lógico (`||`)
  * **4.10.3** NOT lógico (`!`)
* **4.11** Expresiones de asignación
  * **4.11.1** Asignación con operación
* **4.12** Expresiones de evaluación
  * **4.12.1** `eval()`
  * **4.12.2** `eval()` global
  * **4.12.3** `eval()` en modo estricto
* **4.13** Operadores varios
  * **4.13.1** El operador condicional (`?:`)
  * **4.13.2** Primer valor definido (`??`)
  * **4.13.3** El operador `typeof`
  * **4.13.4** El operador `delete`
  * **4.13.5** El operador `await`
  * **4.13.6** El operador `void`
  * **4.13.7** El operador coma (`,`)
* **4.14** Resumen

### Capítulo 5: SENTENCIAS *(pág. PDF 115)*
* **5.1** Sentencias de expresión
* **5.2** Sentencias compuestas y vacías
* **5.3** Condicionales
  * **5.3.1** `if`
  * **5.3.2** `else if`
  * **5.3.3** `switch`
* **5.4** Bucles
  * **5.4.1** `while`
  * **5.4.2** `do/while`
  * **5.4.3** `for`
  * **5.4.4** `for/of`
  * **5.4.5** `for/in`
* **5.5** Saltos
  * **5.5.1** Sentencias etiquetadas
  * **5.5.2** `break`
  * **5.5.3** `continue`
  * **5.5.4** `return`
  * **5.5.5** `yield`
  * **5.5.6** `throw`
  * **5.5.7** `try/catch/finally`
* **5.6** Sentencias varias
  * **5.6.1** `with`
  * **5.6.2** `debugger`
  * **5.6.3** `"use strict"`
* **5.7** Declaraciones
  * **5.7.1** `const`, `let` y `var`
  * **5.7.2** `function`
  * **5.7.3** `class`
  * **5.7.4** `import` y `export`
* **5.8** Resumen de las sentencias de JavaScript

---

# PARTE B — OBJETOS, FUNCIONES Y ORGANIZACIÓN DEL CÓDIGO

### Capítulo 6: OBJETOS *(pág. PDF 147)*
* **6.1** Introducción a los objetos
* **6.2** Crear objetos
  * **6.2.1** Literales de objeto
  * **6.2.2** Crear objetos con `new`
  * **6.2.3** Prototipos
  * **6.2.4** `Object.create()`
* **6.3** Consultar y asignar propiedades
  * **6.3.1** Objetos como arreglos asociativos
  * **6.3.2** Herencia
  * **6.3.3** Errores de acceso a propiedades
* **6.4** Eliminar propiedades
* **6.5** Probar propiedades
* **6.6** Enumerar propiedades
  * **6.6.1** Orden de enumeración de propiedades
* **6.7** Extender objetos
* **6.8** Serializar objetos
* **6.9** Métodos de los objetos
  * **6.9.1** El método `toString()`
  * **6.9.2** El método `toLocaleString()`
  * **6.9.3** El método `valueOf()`
  * **6.9.4** El método `toJSON()`
* **6.10** Sintaxis ampliada de los literales de objeto
  * **6.10.1** Propiedades abreviadas
  * **6.10.2** Nombres de propiedad calculados
  * **6.10.3** Símbolos como nombres de propiedad
  * **6.10.4** El operador spread
  * **6.10.5** Métodos abreviados
  * **6.10.6** Getters y setters de propiedades
* **6.11** Resumen

### Capítulo 7: ARREGLOS *(pág. PDF 173)*
* **7.1** Crear arreglos
  * **7.1.1** Literales de arreglo
  * **7.1.2** El operador spread
  * **7.1.3** El constructor `Array()`
  * **7.1.4** `Array.of()`
  * **7.1.5** `Array.from()`
* **7.2** Leer y escribir elementos de un arreglo
* **7.3** Arreglos dispersos (sparse)
* **7.4** Longitud de un arreglo
* **7.5** Agregar y eliminar elementos
* **7.6** Iterar arreglos
* **7.7** Arreglos multidimensionales
* **7.8** Métodos de arreglos
  * **7.8.1** Métodos iteradores de arreglos
  * **7.8.2** Aplanar arreglos con `flat()` y `flatMap()`
  * **7.8.3** Unir arreglos con `concat()`
  * **7.8.4** Pilas y colas con `push()`, `pop()`, `shift()` y `unshift()`
  * **7.8.5** Subarreglos con `slice()`, `splice()`, `fill()` y `copyWithin()`
  * **7.8.6** Métodos de búsqueda y ordenamiento
  * **7.8.7** Conversión de arreglos a cadenas
  * **7.8.8** Funciones estáticas de `Array`
* **7.9** Objetos similares a arreglos (array-like)
* **7.10** Cadenas como arreglos
* **7.11** Resumen

### Capítulo 8: FUNCIONES *(pág. PDF 199)*
* **8.1** Definir funciones
  * **8.1.1** Declaraciones de función
  * **8.1.2** Expresiones de función
  * **8.1.3** Funciones flecha (arrow functions)
  * **8.1.4** Funciones anidadas
* **8.2** Invocar funciones
  * **8.2.1** Invocación de función
  * **8.2.2** Invocación de método
  * **8.2.3** Invocación de constructor
  * **8.2.4** Invocación indirecta
  * **8.2.5** Invocación implícita de funciones
* **8.3** Argumentos y parámetros de una función
  * **8.3.1** Parámetros opcionales y valores por defecto
  * **8.3.2** Parámetros rest y listas de argumentos de longitud variable
  * **8.3.3** El objeto `arguments`
  * **8.3.4** El operador spread en llamadas a funciones
  * **8.3.5** Desestructurar argumentos de función en parámetros
  * **8.3.6** Tipos de argumento
* **8.4** Funciones como valores
  * **8.4.1** Definir tus propias propiedades de función
* **8.5** Funciones como espacios de nombres
* **8.6** Closures (clausuras)
* **8.7** Propiedades, métodos y constructor de las funciones
  * **8.7.1** La propiedad `length`
  * **8.7.2** La propiedad `name`
  * **8.7.3** La propiedad `prototype`
  * **8.7.4** Los métodos `call()` y `apply()`
  * **8.7.5** El método `bind()`
  * **8.7.6** El método `toString()`
  * **8.7.7** El constructor `Function()`
* **8.8** Programación funcional
  * **8.8.1** Procesar arreglos con funciones
  * **8.8.2** Funciones de orden superior
  * **8.8.3** Aplicación parcial de funciones
  * **8.8.4** Memoización
* **8.9** Resumen

### Capítulo 9: CLASES *(pág. PDF 239)*
* **9.1** Clases y prototipos
* **9.2** Clases y constructores
  * **9.2.1** Constructores, identidad de clase e `instanceof`
  * **9.2.2** La propiedad `constructor`
* **9.3** Clases con la palabra clave `class`
  * **9.3.1** Métodos estáticos
  * **9.3.2** Getters, setters y otras formas de método
  * **9.3.3** Campos públicos, privados y estáticos
  * **9.3.4** Ejemplo: una clase de números complejos
* **9.4** Agregar métodos a clases existentes
* **9.5** Subclases
  * **9.5.1** Subclases y prototipos
  * **9.5.2** Subclases con `extends` y `super`
  * **9.5.3** Delegación en lugar de herencia
  * **9.5.4** Jerarquías de clases y clases abstractas
* **9.6** Resumen

### Capítulo 10: MÓDULOS *(pág. PDF 267)*
* **10.1** Módulos con clases, objetos y closures
  * **10.1.1** Automatizar la modularidad basada en closures
* **10.2** Módulos en Node
  * **10.2.1** Exportaciones en Node
  * **10.2.2** Importaciones en Node
  * **10.2.3** Módulos al estilo Node en la web
* **10.3** Módulos en ES6
  * **10.3.1** Exportaciones ES6
  * **10.3.2** Importaciones ES6
  * **10.3.3** Importaciones y exportaciones con renombrado
  * **10.3.4** Reexportaciones
  * **10.3.5** Módulos JavaScript en la web
  * **10.3.6** Importaciones dinámicas con `import()`
  * **10.3.7** `import.meta.url`
* **10.4** Resumen

---

# PARTE C — BIBLIOTECA ESTÁNDAR Y TEMAS AVANZADOS

### Capítulo 11: LA BIBLIOTECA ESTÁNDAR DE JAVASCRIPT *(pág. PDF 285)*
* **11.1** Conjuntos y mapas
  * **11.1.1** La clase `Set`
  * **11.1.2** La clase `Map`
  * **11.1.3** `WeakMap` y `WeakSet`
* **11.2** Arreglos tipados y datos binarios
  * **11.2.1** Tipos de arreglos tipados
  * **11.2.2** Crear arreglos tipados
  * **11.2.3** Usar arreglos tipados
  * **11.2.4** Métodos y propiedades de los arreglos tipados
  * **11.2.5** `DataView` y endianness
* **11.3** Coincidencia de patrones con expresiones regulares
  * **11.3.1** Definir expresiones regulares
  * **11.3.2** Métodos de cadena para coincidencia de patrones
  * **11.3.3** La clase `RegExp`
* **11.4** Fechas y horas
  * **11.4.1** Marcas de tiempo (timestamps)
  * **11.4.2** Aritmética de fechas
  * **11.4.3** Formatear y analizar cadenas de fecha
* **11.5** Clases de error
* **11.6** Serialización y análisis de JSON
  * **11.6.1** Personalizaciones de JSON
* **11.7** La API de internacionalización
  * **11.7.1** Formatear números
  * **11.7.2** Formatear fechas y horas
  * **11.7.3** Comparar cadenas
* **11.8** La API de consola (`console`)
  * **11.8.1** Salida con formato en la consola
* **11.9** APIs de URL
  * **11.9.1** Funciones de URL heredadas
* **11.10** Temporizadores
* **11.11** Resumen

### Capítulo 12: ITERADORES Y GENERADORES *(pág. PDF 345)*
* **12.1** Cómo funcionan los iteradores
* **12.2** Implementar objetos iterables
  * **12.2.1** «Cerrar» un iterador: el método `return`
* **12.3** Generadores
  * **12.3.1** Ejemplos de generadores
  * **12.3.2** `yield*` y generadores recursivos
* **12.4** Características avanzadas de los generadores
  * **12.4.1** El valor de retorno de una función generadora
  * **12.4.2** El valor de una expresión `yield`
  * **12.4.3** Los métodos `return()` y `throw()` de un generador
  * **12.4.4** Una nota final sobre los generadores
* **12.5** Resumen

### Capítulo 13: JAVASCRIPT ASÍNCRONO *(pág. PDF 359)*
* **13.1** Programación asíncrona con callbacks
  * **13.1.1** Temporizadores
  * **13.1.2** Eventos
  * **13.1.3** Eventos de red
  * **13.1.4** Callbacks y eventos en Node
* **13.2** Promesas (`Promise`)
  * **13.2.1** Usar promesas
  * **13.2.2** Encadenar promesas
  * **13.2.3** Resolver promesas
  * **13.2.4** Más sobre promesas y errores
  * **13.2.5** Promesas en paralelo
  * **13.2.6** Crear promesas
  * **13.2.7** Promesas en secuencia
* **13.3** `async` y `await`
  * **13.3.1** Expresiones `await`
  * **13.3.2** Funciones `async`
  * **13.3.3** Esperar varias promesas
  * **13.3.4** Detalles de implementación
* **13.4** Iteración asíncrona
  * **13.4.1** El bucle `for/await`
  * **13.4.2** Iteradores asíncronos
  * **13.4.3** Generadores asíncronos
  * **13.4.4** Implementar iteradores asíncronos
* **13.5** Resumen

### Capítulo 14: METAPROGRAMACIÓN *(pág. PDF 397)*
* **14.1** Atributos de propiedad
* **14.2** Extensibilidad de objetos
* **14.3** El atributo `prototype`
* **14.4** Símbolos conocidos (well-known symbols)
  * **14.4.1** `Symbol.iterator` y `Symbol.asyncIterator`
  * **14.4.2** `Symbol.hasInstance`
  * **14.4.3** `Symbol.toStringTag`
  * **14.4.4** `Symbol.species`
  * **14.4.5** `Symbol.isConcatSpreadable`
  * **14.4.6** Símbolos de coincidencia de patrones
  * **14.4.7** `Symbol.toPrimitive`
  * **14.4.8** `Symbol.unscopables`
* **14.5** Template tags (etiquetas de plantilla)
* **14.6** La API `Reflect`
* **14.7** Objetos `Proxy`
  * **14.7.1** Invariantes de los proxies
* **14.8** Resumen

---

# PARTE D — PLATAFORMAS DE EJECUCIÓN

### Capítulo 15: JAVASCRIPT EN NAVEGADORES WEB *(pág. PDF 427)*
* **15.1** Fundamentos de la programación web
  * **15.1.1** JavaScript en etiquetas `<script>` de HTML
  * **15.1.2** El Document Object Model (DOM)
  * **15.1.3** El objeto global en los navegadores
  * **15.1.4** Los scripts comparten un espacio de nombres
  * **15.1.5** Ejecución de programas JavaScript
  * **15.1.6** Entrada y salida de un programa
  * **15.1.7** Errores de programa
  * **15.1.8** El modelo de seguridad web
* **15.2** Eventos
  * **15.2.1** Categorías de eventos
  * **15.2.2** Registrar manejadores de eventos
  * **15.2.3** Invocación de los manejadores de eventos
  * **15.2.4** Propagación de eventos
  * **15.2.5** Cancelación de eventos
  * **15.2.6** Despachar eventos personalizados
* **15.3** Manipular documentos con scripts
  * **15.3.1** Seleccionar elementos del documento
  * **15.3.2** Estructura del documento y recorrido
  * **15.3.3** Atributos
  * **15.3.4** Contenido de los elementos
  * **15.3.5** Crear, insertar y eliminar nodos
  * **15.3.6** Ejemplo: generar una tabla de contenido
* **15.4** Manipular CSS con scripts
  * **15.4.1** Clases CSS
  * **15.4.2** Estilos en línea
  * **15.4.3** Estilos calculados
  * **15.4.4** Manipular hojas de estilo
  * **15.4.5** Animaciones y eventos CSS
* **15.5** Geometría del documento y desplazamiento (scroll)
  * **15.5.1** Coordenadas del documento y del viewport
  * **15.5.2** Consultar la geometría de un elemento
  * **15.5.3** Determinar el elemento en un punto
  * **15.5.4** Desplazamiento
  * **15.5.5** Tamaño del viewport, tamaño del contenido y posición de scroll
* **15.6** Web Components
  * **15.6.1** Usar Web Components
  * **15.6.2** Plantillas HTML
  * **15.6.3** Elementos personalizados (custom elements)
  * **15.6.4** Shadow DOM
  * **15.6.5** Ejemplo: un Web Component `<search-box>`
* **15.7** SVG: gráficos vectoriales escalables
  * **15.7.1** SVG en HTML
  * **15.7.2** Manipular SVG con scripts
  * **15.7.3** Crear imágenes SVG con JavaScript
* **15.8** Gráficos en un `<canvas>`
  * **15.8.1** Trazados y polígonos
  * **15.8.2** Dimensiones y coordenadas del canvas
  * **15.8.3** Atributos gráficos
  * **15.8.4** Operaciones de dibujo en el canvas
  * **15.8.5** Transformaciones del sistema de coordenadas
  * **15.8.6** Recorte (clipping)
  * **15.8.7** Manipulación de píxeles
* **15.9** APIs de audio
  * **15.9.1** El constructor `Audio()`
  * **15.9.2** La API WebAudio
* **15.10** Ubicación, navegación e historial
  * **15.10.1** Cargar documentos nuevos
  * **15.10.2** Historial de navegación
  * **15.10.3** Gestión del historial con eventos `hashchange`
  * **15.10.4** Gestión del historial con `pushState()`
* **15.11** Redes
  * **15.11.1** `fetch()`
  * **15.11.2** Server-Sent Events
  * **15.11.3** WebSockets
* **15.12** Almacenamiento
  * **15.12.1** `localStorage` y `sessionStorage`
  * **15.12.2** Cookies
  * **15.12.3** IndexedDB
* **15.13** Hilos de trabajo (Workers) y mensajería
  * **15.13.1** Objetos `Worker`
  * **15.13.2** El objeto global en los workers
  * **15.13.3** Importar código en un worker
  * **15.13.4** Modelo de ejecución de un worker
  * **15.13.5** `postMessage()`, `MessagePort` y `MessageChannel`
  * **15.13.6** Mensajería entre orígenes con `postMessage()`
* **15.14** Ejemplo: el conjunto de Mandelbrot
* **15.15** Resumen y sugerencias de lectura adicional
  * **15.15.1** HTML y CSS
  * **15.15.2** Rendimiento
  * **15.15.3** Seguridad
  * **15.15.4** WebAssembly
  * **15.15.5** Más funciones de documento y ventana
  * **15.15.6** Eventos
  * **15.15.7** Aplicaciones web progresivas (PWA) y service workers
  * **15.15.8** APIs de dispositivos móviles
  * **15.15.9** APIs binarias
  * **15.15.10** APIs de medios
  * **15.15.11** Criptografía y APIs relacionadas

### Capítulo 16: JAVASCRIPT DEL LADO DEL SERVIDOR CON NODE *(pág. PDF 595)*
* **16.1** Fundamentos de la programación en Node
  * **16.1.1** Salida por consola
  * **16.1.2** Argumentos de línea de comandos y variables de entorno
  * **16.1.3** Ciclo de vida de un programa
  * **16.1.4** Módulos de Node
  * **16.1.5** El gestor de paquetes de Node (npm)
* **16.2** Node es asíncrono por defecto
* **16.3** Buffers
* **16.4** Eventos y `EventEmitter`
* **16.5** Streams
  * **16.5.1** Pipes
  * **16.5.2** Iteración asíncrona
  * **16.5.3** Escribir en streams y manejar la contrapresión (backpressure)
  * **16.5.4** Leer streams con eventos
* **16.6** Detalles del proceso, la CPU y el sistema operativo
* **16.7** Trabajar con archivos
  * **16.7.1** Rutas, descriptores de archivo y `FileHandle`
  * **16.7.2** Leer archivos
  * **16.7.3** Escribir archivos
  * **16.7.4** Operaciones con archivos
  * **16.7.5** Metadatos de archivos
  * **16.7.6** Trabajar con directorios
* **16.8** Clientes y servidores HTTP
* **16.9** Servidores y clientes de red no HTTP
* **16.10** Trabajar con procesos hijos
  * **16.10.1** `execSync()` y `execFileSync()`
  * **16.10.2** `exec()` y `execFile()`
  * **16.10.3** `spawn()`
  * **16.10.4** `fork()`
* **16.11** Worker threads
  * **16.11.1** Crear workers y pasar mensajes
  * **16.11.2** El entorno de ejecución de un worker
  * **16.11.3** Canales de comunicación y `MessagePort`
  * **16.11.4** Transferir `MessagePort` y arreglos tipados
  * **16.11.5** Compartir arreglos tipados entre hilos
* **16.12** Resumen

---

# PARTE E — HERRAMIENTAS

### Capítulo 17: HERRAMIENTAS Y EXTENSIONES DE JAVASCRIPT *(pág. PDF 653)*
* **17.1** Análisis de código con ESLint (linting)
* **17.2** Formateo de código con Prettier
* **17.3** Pruebas unitarias con Jest
* **17.4** Gestión de paquetes con npm
* **17.5** Empaquetado de código (bundling)
* **17.6** Transpilación con Babel
* **17.7** JSX: expresiones de marcado dentro de JavaScript
* **17.8** Verificación de tipos con Flow
  * **17.8.1** Instalar y ejecutar Flow
  * **17.8.2** Usar anotaciones de tipo
  * **17.8.3** Tipos de clase
  * **17.8.4** Tipos de objeto
  * **17.8.5** Alias de tipo
  * **17.8.6** Tipos de arreglo
  * **17.8.7** Otros tipos parametrizados
  * **17.8.8** Tipos de solo lectura
  * **17.8.9** Tipos de función
  * **17.8.10** Tipos unión
  * **17.8.11** Tipos enumerados y uniones discriminadas
* **17.9** Resumen

---

## 3. Propuesta de ritmo (mía, no viene del libro)

| Parte | Capítulos | Duración sugerida | Práctica sugerida |
|---|---|---|---|
| **A. Núcleo del lenguaje** | 1–5 | 9 semanas | Resolver 30 ejercicios cortos de tipos, conversiones, operadores y control de flujo. |
| **B. Objetos, funciones y código** | 6–10 | 11 semanas | Construir una pequeña biblioteca con clases, closures y módulos ES6. |
| **C. Biblioteca estándar y avanzado** | 11–14 | 9 semanas | Escribir un procesador de datos con `Map`, expresiones regulares, JSON y `async/await`. |
| **D. Navegador y Node** | 15–16 | 10 semanas | Crear una página interactiva con DOM y `fetch()`, y un servidor HTTP con Node. |
| **E. Herramientas** | 17 | 2 semanas | Configurar ESLint, Prettier y Jest en un proyecto propio. |

Total aproximado: **~41 semanas** a ritmo de 5–8 h/semana. Para un curso introductorio, el núcleo sería las Partes A y B, el capítulo 13 y la parte esencial del capítulo 15 (DOM, eventos y `fetch()`).

---

## 4. Notas de fidelidad (qué es verificado y qué es inferido)

1. **Fuente de la estructura:** este PDF trae **marcadores integrados** con los 17 capítulos y todos sus subapartados, y esos marcadores son la fuente del temario; los niveles de jerarquía vienen del archivo, no de mi inferencia. Incluí todas las secciones. No incluí el índice alfabético (PDF pág. 685), la biografía del autor ni el colofón, ni los agradecimientos y datos de contacto del prefacio.
2. **Páginas PDF, no impresas:** las páginas indicadas son las del archivo PDF (707 en total) y no coinciden con la numeración impresa del libro.
3. **Páginas con poco texto:** 16 páginas tenían muy poco texto extraíble. Las revisé en una hoja de contacto de baja resolución: la 1 es la portada, la 2 es la contraportada con el resumen del libro, la 5 es la portadilla, la 7 es la dedicatoria y las páginas 4, 8, 14, 40, 146, 172, 238, 344, 396, 426, 594 y 684 se ven en blanco (separadores entre capítulos). Por ser de baja resolución, no puedo descartar un detalle pequeño en alguna de ellas.
4. **Alcance de la lectura:** solo leí los marcadores, la portada y la página de créditos. **No leí el contenido interno de los capítulos**, por lo que este temario describe qué cubre el libro, no el detalle de cada sección.
5. **Vigencia:** es la 7.ª edición, publicada en mayo de 2020. JavaScript evoluciona cada año y el ecosistema de herramientas del capítulo 17 (por ejemplo Flow, Babel o Jest) puede haber cambiado desde entonces; verifica la vigencia antes de basar un curso en él.
6. **Derechos de autor:** la página de créditos dice «Copyright © 2020 David Flanagan. All rights reserved.» (O'Reilly). Los títulos están redactados con mis palabras, pero si vas a **publicar** este temario o usarlo en un curso comercial, conviene que verifiques que no infrinja los términos de uso. Esto no es asesoría legal.
7. **Las partes, las duraciones y las prácticas** son decisiones de diseño mías; no vienen del libro. La relación con tu ruta de cursos es una inferencia mía.
