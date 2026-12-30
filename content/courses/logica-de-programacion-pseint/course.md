---
slug: logica-de-programacion-pseint
referenceFile: temario_manual_programacion_logica.md
title: "Lógica de programación con PSeInt"
description: "Aprende a analizar problemas y expresar algoritmos con pseudocódigo y diagramas de flujo antes de pasar a un lenguaje de programación."
category: Programación
categorySlug: programacion
level: Inicial
duration: "≈15 semanas · 5–8 h/semana"
order: 1
accent: violet
icon: code
technologyIcons:
  - name: Programación con PSeInt
    file: programing
    extension: png
modules:
  - slug: 01-presentacion-y-pseint
    order: 1
    part: Preparación y conceptos
    title: Presentación y PSeInt
    summary: Conoce el propósito de la ruta, la herramienta PSeInt y sus pasos iniciales de instalación.
    duration: 1 semana
    topics:
      - "1.1 Propósito: resolver problemas básicos y representarlos con diagramas y pseudocódigo"
      - "1.2 PSeInt: pseudolenguaje en español y editor de diagramas de flujo"
      - "1.3 Instalación según el sistema operativo"
    practice: Instala PSeInt y ejecuta un primer ejemplo.
    deliverable: Captura del programa funcionando.
  - slug: 02-introduccion-a-la-programacion
    order: 2
    part: Preparación y conceptos
    title: Introducción a la programación
    summary: Descompón problemas, identifica datos y formula algoritmos antes de escribir pseudocódigo.
    duration: 1 semana
    topics:
      - "2.1 Programar: código, estructura de datos y entradas, procesos y salidas"
      - "2.2 Comprensión del problema"
      - "2.3 Búsqueda de una solución y abstracción"
      - "2.4 Enunciado y características de un algoritmo"
      - "2.5 Acciones básicas de un algoritmo computacional"
      - "2.6 Diagramas, diagramas de flujo de datos y pseudocódigo"
    practice: Generaliza tres enunciados particulares e identifica sus entradas y salidas.
    deliverable: Tres enunciados generales con entradas y salidas.
  - slug: 03-estructura-de-un-programa
    order: 3
    part: Preparación y conceptos
    title: Estructura de un programa
    summary: Reconoce instrucciones, variables, tipos de datos y expresiones que componen un programa.
    duration: 2 semanas
    topics:
      - "3.1 Código fuente, intérpretes, sintaxis, instrucciones y sentencias"
      - "3.2 Variables y tipos primitivos: lógico, numérico y alfanumérico"
      - "3.3 Operadores matemáticos, relacionales y lógicos; concatenación y precedencia"
      - "3.4 Delimitadores y organización de expresiones"
    practice: Evalúa expresiones a mano y aplica las reglas de precedencia.
    deliverable: Hoja de ejercicios resuelta.
  - slug: 04-comenzando-a-programar
    order: 4
    part: Primeros algoritmos
    title: Comenzando a programar
    summary: Resuelve problemas aritméticos sencillos mediante análisis de datos, pseudocódigo y pruebas.
    duration: 1 semana
    topics:
      - "4.1 Algoritmo de suma: datos, expresión, pseudocódigo y ejecución en PSeInt"
      - "4.2 Algoritmo del triángulo: entradas, salidas, fórmulas y diagrama de flujo"
      - "4.3 Mensajes al usuario y comprobación con casos de prueba"
    practice: Programa la suma y el cálculo del área de un triángulo, y comprueba sus resultados.
    deliverable: Dos archivos `.psc`.
  - slug: 05-programacion-estructurada
    order: 5
    part: Primeros algoritmos
    title: Programación estructurada
    summary: Construye algoritmos con decisiones, ciclos y variables de control para resolver tareas repetitivas.
    duration: 3 semanas
    topics:
      - "5.1 Decisiones con `Si … Entonces … Sino` y validación de datos"
      - "5.2 Repetición con `Mientras`"
      - "5.3 Tabla de multiplicar y ciclos `Para … Hasta … Hacer`"
      - "5.4 Contadores y acumuladores"
      - "5.5 Variables de control o flags"
      - "5.6 Intercambio de variables (swap)"
    practice: Resuelve un ejercicio para cada contador, acumulador y flag.
    deliverable: Carpeta de seis algoritmos con lote de prueba.
  - slug: 06-funciones
    order: 6
    part: Primeros algoritmos
    title: Funciones
    summary: Utiliza funciones matemáticas, trigonométricas y de texto disponibles en PSeInt.
    duration: 1 semana
    topics:
      - "6.1 Funciones y parámetros"
      - "6.2 Funciones matemáticas: raíz, valor absoluto, truncamiento, redondeo y azar"
      - "6.3 Funciones trigonométricas"
      - "6.4 Funciones para medir, modificar y combinar cadenas de texto"
    practice: Combina funciones de texto y matemáticas para validar datos.
    deliverable: Programa de validación de datos.
  - slug: 07-arreglos
    order: 7
    part: Datos en memoria y disco
    title: Arreglos
    summary: Almacena y procesa conjuntos ordenados de datos en vectores y conoce la estructura de matrices.
    duration: 3 semanas
    topics:
      - "7.1 Arreglos, dimensiones e índices"
      - "7.2 Declaración y procesamiento de vectores"
      - "7.3 Resolución por partes con metodología Top-Down"
      - "7.4 Búsqueda y ordenamiento de vectores, incluido el método de burbujeo"
      - "7.5 Matrices: tema anunciado en la fuente, sin desarrollo en el manual"
    practice: Carga, promedia y ordena un vector de ventas.
    deliverable: Algoritmo de ventas ordenado.
  - slug: 08-archivos
    order: 8
    part: Datos en memoria y disco
    title: Archivos
    summary: Lee y escribe archivos de datos y organiza procesos secuenciales con registros agrupados.
    duration: 3 semanas
    topics:
      - "8.1 Archivos planos, registros y campos"
      - "8.2 Apertura, lectura, detección del fin de archivo y escritura"
      - "8.3 Creación y lectura de archivos con datos validados"
      - "8.4 Procesamiento de dos archivos y corte de control"
      - "8.5 Funciones y subprocesos auxiliares usados en los ejemplos"
    practice: Crea un archivo validado y genera un informe con corte de control.
    deliverable: "Dos algoritmos: carga y reporte."
---

La estructura sigue el *Manual de Programación Lógica: Introducción a la Programación con la ayuda de PSeInt*, de Lic. Ricardo Saucedo (2015), publicado bajo licencia Creative Commons Atribución-NoComercial-CompartirIgual 4.0 Internacional (CC BY-NC-SA 4.0). Si se publica una adaptación, conserva la atribución y revisa las condiciones de la licencia.

El manual se declara en proceso de elaboración: el apartado de matrices no desarrolla el tema y algunas funciones y subprocesos aparecen en ejemplos sin una explicación formal. La versión de PSeInt descrita es de 2015; verifica la vigencia de la herramienta y sus funciones antes de preparar lecciones.