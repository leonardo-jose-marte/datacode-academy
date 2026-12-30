---
slug: javascript-guia-definitiva
referenceFile: temario_javascript_the_definitive_guide.md
title: "JavaScript: la guía definitiva"
description: "Un recorrido por el lenguaje JavaScript, sus bibliotecas, ejecución en navegadores y Node, y herramientas de desarrollo."
category: Desarrollo web
categorySlug: desarrollo-web
level: Inicial a avanzado
duration: "Material preliminar + 17 capítulos"
order: 3
accent: orange
icon: web
technologyIcons:
  - name: JavaScript
    file: js
    extension: png
modules:
  - slug: 00-material-preliminar
    order: 1
    part: Material preliminar
    title: Material preliminar
    summary: Introduce las convenciones y el código de ejemplo usados en la referencia.
    topics:
      - "Convenciones editoriales"
      - "Código de ejemplo"
  - slug: 01-introduccion-a-javascript
    order: 2
    part: "Parte A · Núcleo del lenguaje"
    title: Introducción a JavaScript
    summary: Presenta el lenguaje mediante su exploración, primeros ejemplos y un recorrido inicial.
    topics:
      - "Explorar JavaScript y ejecutar Hola Mundo"
      - "Recorrido inicial por las características del lenguaje"
      - "Ejemplo de histogramas de frecuencia de caracteres"
  - slug: 02-estructura-lexica
    order: 3
    part: "Parte A · Núcleo del lenguaje"
    title: Estructura léxica
    summary: Reconoce cómo se escribe y tokeniza un programa JavaScript.
    topics:
      - "Texto de programa, comentarios y literales"
      - "Identificadores, palabras reservadas y Unicode"
      - "Puntos y coma opcionales"
  - slug: 03-tipos-valores-y-variables
    order: 4
    part: "Parte A · Núcleo del lenguaje"
    title: Tipos, valores y variables
    summary: Recorre los valores fundamentales, las variables y los tipos del lenguaje.
    topics:
      - "Números, fechas y aritmética"
      - "Texto, valores booleanos y `null`/`undefined`"
      - "Variables, objetos, conversiones y comparaciones"
  - slug: 04-expresiones-y-operadores
    order: 5
    part: "Parte A · Núcleo del lenguaje"
    title: Expresiones y operadores
    summary: Combina valores mediante expresiones, operadores y estructuras de objetos y arreglos.
    topics:
      - "Expresiones primarias y creación de objetos o arreglos"
      - "Operadores aritméticos, relacionales y lógicos"
      - "Asignaciones, evaluación y operadores avanzados"
  - slug: 05-sentencias
    order: 6
    part: "Parte A · Núcleo del lenguaje"
    title: Sentencias
    summary: Controla el flujo del programa con sentencias y estructuras de ejecución.
    topics:
      - "Sentencias de expresión y bloques"
      - "Condiciones y ciclos"
      - "Excepciones y declaraciones"
  - slug: 06-objetos
    order: 7
    part: "Parte B · Objetos y organización del código"
    title: Objetos
    summary: Crea objetos y explora propiedades, prototipos y operaciones sobre objetos.
    topics:
      - "Creación y consulta de objetos"
      - "Propiedades, atributos y métodos"
      - "Prototipos y extensibilidad"
  - slug: 07-arreglos
    order: 8
    part: "Parte B · Objetos y organización del código"
    title: Arreglos
    summary: Organiza colecciones ordenadas y opera sobre sus elementos.
    topics:
      - "Creación, lectura y modificación de arreglos"
      - "Iteración y métodos de arreglos"
      - "Arreglos multidimensionales y técnicas relacionadas"
  - slug: 08-funciones
    order: 9
    part: "Parte B · Objetos y organización del código"
    title: Funciones
    summary: Define funciones y estudia argumentos, alcance, cierres y patrones funcionales.
    topics:
      - "Declaraciones y expresiones de función"
      - "Argumentos, parámetros y valores de retorno"
      - "Alcance, cierres y funciones como valores"
  - slug: 09-clases
    order: 10
    part: "Parte B · Objetos y organización del código"
    title: Clases
    summary: Modela objetos con clases, constructores, métodos y herencia.
    topics:
      - "Clases y prototipos"
      - "Constructores, métodos y propiedades"
      - "Subclases y herencia"
  - slug: 10-modulos
    order: 11
    part: "Parte B · Objetos y organización del código"
    title: Módulos
    summary: Organiza programas JavaScript en módulos y comparte código entre ellos.
    topics:
      - "Diseño de módulos"
      - "Exportaciones e importaciones"
      - "Organización y carga de dependencias"
  - slug: 11-biblioteca-estandar
    order: 12
    part: "Parte C · Biblioteca estándar y temas avanzados"
    title: Biblioteca estándar de JavaScript
    summary: Recorre las colecciones, expresiones regulares, fechas y otras utilidades estándar.
    topics:
      - "Conjuntos y mapas"
      - "Expresiones regulares, fechas y cadenas"
      - "JSON, internacionalización y otras APIs de biblioteca"
  - slug: 12-iteradores-y-generadores
    order: 13
    part: "Parte C · Biblioteca estándar y temas avanzados"
    title: Iteradores y generadores
    summary: Comprende la iteración y define objetos iterables y generadores.
    topics:
      - "Protocolo de iteradores"
      - "Objetos iterables personalizados"
      - "Funciones generadoras y `yield`"
  - slug: 13-javascript-asincrono
    order: 14
    part: "Parte C · Biblioteca estándar y temas avanzados"
    title: JavaScript asíncrono
    summary: Coordina tareas asíncronas con callbacks, promesas y sintaxis moderna.
    topics:
      - "Callbacks y temporizadores"
      - "Promesas y encadenamiento de tareas"
      - "Funciones `async` y `await`"
  - slug: 14-metaprogramacion
    order: 15
    part: "Parte C · Biblioteca estándar y temas avanzados"
    title: Metaprogramación
    summary: Examina propiedades, control de objetos y mecanismos de metaprogramación.
    topics:
      - "Atributos y descriptores de propiedades"
      - "Extensibilidad de objetos"
      - "Proxies y reflexión"
  - slug: 15-javascript-en-navegadores
    order: 16
    part: "Parte D · Plataformas de ejecución"
    title: JavaScript en navegadores web
    summary: Recorre las APIs del navegador para documentos, eventos, formularios y comunicaciones.
    topics:
      - "Ejecución en HTML y modelo de objetos del documento"
      - "Eventos, formularios y almacenamiento del navegador"
      - "Red, gráficos, medios y seguridad web"
  - slug: 16-javascript-con-node
    order: 17
    part: "Parte D · Plataformas de ejecución"
    title: JavaScript del lado del servidor con Node
    summary: Presenta Node y las APIs del entorno de ejecución del lado del servidor.
    topics:
      - "Ejecución y salida por consola"
      - "Módulos, procesos y sistema de archivos"
      - "Red y servicios del entorno Node descritos en el capítulo"
  - slug: 17-herramientas-y-extensiones
    order: 18
    part: "Parte E · Herramientas"
    title: Herramientas y extensiones de JavaScript
    summary: Agrupa herramientas de análisis, formato y desarrollo mencionadas al cierre de la guía.
    topics:
      - "Análisis estático con ESLint"
      - "Formato de código con Prettier"
      - "Otras herramientas y extensiones del capítulo"
---

Este índice sigue la estructura de `temario_javascript_the_definitive_guide.md`, basada en *JavaScript: The Definitive Guide*, 7.ª edición (David Flanagan, O’Reilly, 2020). La referencia explica que sus cinco partes son una agrupación editorial y que los títulos fueron redactados en español a partir del índice del PDF. Es una ruta de consulta; revisa permisos y atribuciones antes de publicar material derivado.