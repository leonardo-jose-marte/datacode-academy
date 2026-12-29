# Temario Completo: Manual de Programación Lógica (Introducción a la Programación con PSeInt)

> **Fuente:** *Manual de Programación Lógica: Introducción a la Programación con la ayuda de PSeInt*, Lic. Ricardo Saucedo, versión del 30 de julio de 2015 (58 páginas). El propio documento se declara **«en proceso de elaboración»**. El temario sigue el índice del manual y lo completa con los temas que aparecen en el cuerpo del texto; los títulos están redactados en español con mis propias palabras. Las palabras reservadas del pseudocódigo (`Leer`, `Escribir`, `Mientras`, etc.) y los nombres de funciones se mantienen tal cual.
>
> **Pág.** indica la página impresa del manual, que coincide con la página del PDF.
>
> **Etiquetas:** los temas **sin etiqueta** figuran en el índice del manual. Los marcados con `[cuerpo]` están desarrollados en el texto pero **no tienen entrada propia en el índice**.
>
> **Relación con tu ruta de cursos (sugerencia mía):** es un curso previo natural de lógica de programación antes de tus cursos de Python y de bases de datos desde cero, porque enseña el razonamiento (variables, decisiones, ciclos, arreglos, archivos) sin depender de un lenguaje real.

---

## 1. Mapa de Ruta (Diagrama en Texto Plano)

```text
[PROGRAMACIÓN LÓGICA CON PSEINT — del problema al algoritmo]
        │
        ▼
╔═ PARTE A · PREPARACIÓN Y CONCEPTOS ═╗
  [Cap. 1  Presentación y herramienta]
        ▼
  [Cap. 2  Introducción a la programación]
        ▼
  [Cap. 3  Estructura de un programa]
╚══════════════════════════════════════╝
        │
        ▼
╔═ PARTE B · PRIMEROS ALGORITMOS ═╗
  [Cap. 4  Comenzando a programar]
        ▼
  [Cap. 5  Programación estructurada]
        ▼
  [Cap. 6  Funciones]
╚═════════════════════════════════╝
        │
        ▼
╔═ PARTE C · DATOS EN MEMORIA Y EN DISCO ═╗
  [Cap. 7  Arreglos]
        ▼
  [Cap. 8  Archivos]
╚═════════════════════════════════════════╝
```

---

## 2. Índice Decimal Completo

# PARTE A — PREPARACIÓN Y CONCEPTOS

### Capítulo 1: PRESENTACIÓN *(pág. 5)*
* **1.1** Objetivo de la guía: comprender la mecánica de resolver problemas básicos y representarlos como diagrama y pseudocódigo `[cuerpo]`
* **1.2** La herramienta de estudio: PSeInt `[cuerpo]`
  * **1.2.1** Qué es PSeInt y para quién está diseñado (pseudolenguaje en español con editor de diagramas de flujo)
  * **1.2.2** Versión usada en el manual (07/04/2015) y licencia del programa
* **1.3** Instalación del programa
  * **1.3.1** Descarga según el sistema operativo (GNU Linux, Windows, Mac OS)

### Capítulo 2: INTRODUCCIÓN A LA PROGRAMACIÓN *(pág. 6)*
* **2.1** Qué es programar `[cuerpo]`
  * **2.1.1** Las dos partes de un programa: el código y la estructura de datos
  * **2.1.2** Datos de entrada, de proceso y de salida; las variables
  * **2.1.3** Las 7 tareas del proceso de programación (de comprender el problema a validar con un lote de prueba)
* **2.2** Comprensión del problema *(pág. 6)*
* **2.3** Encontrar una solución *(pág. 7)*
  * **2.3.1** Abstraer y generalizar el problema (de un caso particular a uno general) `[cuerpo]`
  * **2.3.2** Qué debe quedar claro: datos de entrada, información de salida, métodos y fórmulas `[cuerpo]`
* **2.4** Enunciar un algoritmo *(pág. 7)*
  * **2.4.1** Evento computable y dato `[cuerpo]`
  * **2.4.2** Constantes y datos variables (ejemplo: perímetro de una circunferencia) `[cuerpo]`
* **2.5** Algoritmo *(pág. 8)*
  * **2.5.1** Definición de algoritmo
  * **2.5.2** Características deseables: único comienzo y final, secuencial, finito, eficiente, legible, modificable, modular `[cuerpo]`
* **2.6** Características de un algoritmo computacional *(pág. 9)*
  * **2.6.1** Las 7 acciones básicas permitidas: entrada, salida, asignación, bifurcación, repetición condicional, iteración y selección entre varios flujos `[cuerpo]`
* **2.7** Diagrama *(pág. 10)*
  * **2.7.1** Tipos de diagramas (Venn, entidad-relación, flujo de datos, Nassi-Shneiderman) `[cuerpo]`
* **2.8** DFD: Diagramas de Flujo de Datos *(pág. 10)*
  * **2.8.1** Origen del diagrama de flujo aplicado a la informática y el flujo de proceso `[cuerpo]`
  * **2.8.2** Elementos del DFD en PSeInt y su correspondencia con el pseudocódigo (Ilustración 3) `[cuerpo]`
* **2.9** Pseudocódigo *(pág. 11)*

### Capítulo 3: ESTRUCTURA DE UN PROGRAMA *(pág. 12)*
* **3.1** El código
  * **3.1.1** Código fuente, código objeto e intérpretes `[cuerpo]`
  * **3.1.2** Oraciones declarativas (sentencias) e imperativas (instrucciones) `[cuerpo]`
  * **3.1.3** Análisis sintáctico y errores de sintaxis `[cuerpo]`
  * **3.1.4** Sintaxis *(pág. 12)*
    * **3.1.4.1** Palabras reservadas y su significado (`Leer`, `Escribir`, asignación, `Si`, `Mientras`, `Repetir`, `Para`, `Según`, `Proceso`) `[cuerpo]`
    * **3.1.4.2** Símbolos de elementos obligatorios: `<v>`, `<k>`, `<e>`, `<n>` `[cuerpo]`
  * **3.1.5** Instrucciones *(pág. 13)*: `Leer`, `Escribir` y asignar
  * **3.1.6** Sentencias *(pág. 14)*
    * **3.1.6.1** Sentencias anidadas y programación estructurada `[cuerpo]`
* **3.2** Estructura de datos *(pág. 14)*
  * **3.2.1** Variables: nombre único y reglas para formarlo `[cuerpo]`
  * **3.2.2** Tipos primitivos: lógico (booleano), numérico y alfanumérico (cadena de texto) `[cuerpo]`
* **3.3** Expresiones *(pág. 15)*
  * **3.3.1** Operadores *(pág. 15)*
    * **3.3.1.1** Matemáticos
    * **3.3.1.2** Relacionales
    * **3.3.1.3** Lógicos
    * **3.3.1.4** Concatenación
    * **3.3.1.5** Operadores binarios y monarios (NOT, menos) `[cuerpo]`
  * **3.3.2** Reglas de precedencia *(pág. 16)*
    * **3.3.2.1** Orden de prioridad y uso de paréntesis `[cuerpo]`
    * **3.3.2.2** Ejemplo resuelto: distancia en tiro vertical, subexpresión por subexpresión `[cuerpo]`
  * **3.3.3** Operadores lógicos *(pág. 17)*: tablas de verdad de AND, OR y NOT
* **3.4** Delimitadores *(pág. 17)*: comillas, apóstrofo, paréntesis, coma, espacio, salto de línea y corchetes

---

# PARTE B — PRIMEROS ALGORITMOS

### Capítulo 4: COMENZANDO A PROGRAMAR *(pág. 18)*
* **4.1** Algoritmo de suma *(pág. 18)*
  * **4.1.1** Enunciado, análisis de datos y expresión a utilizar `[cuerpo]`
  * **4.1.2** Pseudocódigo del proceso `[cuerpo]`
  * **4.1.3** Escribir el algoritmo en PSeInt con el panel de comandos y guardarlo `[cuerpo]`
  * **4.1.4** Ver el diagrama de flujo de datos `[cuerpo]`
  * **4.1.5** Ejecutar y comprobar con un lote de prueba `[cuerpo]`
  * **4.1.6** Mejorar la interacción con mensajes al usuario `[cuerpo]`
* **4.2** Algoritmo del triángulo *(pág. 21)*
  * **4.2.1** Comprensión del problema: cómo calcular el área de cualquier triángulo (teorema de Herón) `[cuerpo]`
  * **4.2.2** Variables de entrada, de salida y de proceso; fórmulas `[cuerpo]`
  * **4.2.3** La raíz cuadrada como potencia ½ y los comentarios con `//` `[cuerpo]`
  * **4.2.4** Pseudocódigo y diagrama de flujo `[cuerpo]`

### Capítulo 5: COMENZANDO CON LA PROGRAMACIÓN ESTRUCTURADA *(pág. 24)*
* **5.1** Estructura de decisión *(pág. 24)*
  * **5.1.1** Por qué validar los datos ingresados `[cuerpo]`
  * **5.1.2** `Si … Entonces … Sino … FinSi` y validación combinada con el operador AND `[cuerpo]`
* **5.2** Estructura repetitiva *(pág. 25)*
  * **5.2.1** `Mientras … Hacer` `[cuerpo]`
  * **5.2.2** Procesar varios triángulos y encontrar el de mayor área, guardando el máximo `[cuerpo]`
  * **5.2.3** Cómo saber cuándo no hay más datos: preguntar al usuario `[cuerpo]`
* **5.3** Algoritmo de la tabla de multiplicar *(pág. 28)*
* **5.4** Estructura iterativa *(pág. 28)*
  * **5.4.1** `Para … Hasta … Hacer` y sus beneficios frente a `Mientras` `[cuerpo]`
* **5.5** Variables especiales *(pág. 29)*
  * **5.5.1** Variable contadora *(pág. 30)*
    * **5.5.1.1** Ejemplo: contar pares e impares de un conjunto `[cuerpo]`
    * **5.5.1.2** Los tres estados de un contador: inicialización, incremento, uso final `[cuerpo]`
  * **5.5.2** Variable acumuladora *(pág. 31)*
    * **5.5.2.1** Ejemplo: promedio de edades `[cuerpo]`
    * **5.5.2.2** Indicar el fin de la carga con un valor imposible (centinela) `[cuerpo]`
  * **5.5.3** Variable flag, bandera o señal *(pág. 33)*
    * **5.5.3.1** Ejemplo: menor múltiplo de 3 de un conjunto `[cuerpo]`
* **5.6** Intercambio de variables o swap *(pág. 34)*: la variable auxiliar

### Capítulo 6: FUNCIONES *(pág. 35)*
* **6.1** Qué es una función y qué son los parámetros `[cuerpo]`
* **6.2** Matemáticas
  * **6.2.1** `RAIZ` / `RC`, `ABS`, `TRUNC`, `REDON`, `AZAR`, `LN`, `EXP`
* **6.3** Trigonométricas
  * **6.3.1** `SEN`, `COS`, `TAN`, `ASEN`, `ACOS`, `ATAN`
* **6.4** Funciones de cadena de texto
  * **6.4.1** `LONGITUD`, `MAYUSCULAS`, `MINUSCULAS`, `SUBCADENA`, `CONCATENAR`, `CONVERTIRANUMERO`, `CONVERTIRATEXTO`

---

# PARTE C — DATOS EN MEMORIA Y EN DISCO

### Capítulo 7: ARREGLOS *(pág. 37)*
* **7.1** Qué es un arreglo (array) y sus características: nombre común, índice, orden secuencial desde 0 o 1, elementos homogéneos `[cuerpo]`
* **7.2** Dimensión e índice *(pág. 37)*: analogía de los cajones para variables sin dimensión, de una, de dos y de tres dimensiones `[cuerpo]`
* **7.3** Declaración de una variable de tipo array *(pág. 38)*: la palabra reservada `Dimension`
* **7.4** Vectores *(pág. 38)*
  * **7.4.1** Resolver por partes con la metodología Top-Down (ejemplo: ventas mensuales bajo el promedio) `[cuerpo]`
  * **7.4.2** Carga de un vector *(pág. 39)*
  * **7.4.3** Procesamiento del vector cargado *(pág. 39)*
  * **7.4.4** Búsqueda y muestra del vector *(pág. 39)*
  * **7.4.5** Programa completo y su versión reducida (acumular mientras se carga) `[cuerpo]`
  * **7.4.6** Ordenamiento de un vector *(pág. 42)*
    * **7.4.6.1** Ordenamiento por comparaciones sucesivas y su baja performance (tabla de cantidad de comparaciones) `[cuerpo]`
    * **7.4.6.2** Mantener la asociación entre vectores al ordenar (ventas y nombres de meses) `[cuerpo]`
  * **7.4.7** Ordenamiento por burbujeo *(pág. 46)*
  * **7.4.8** Primera optimización: acortamiento del ciclo de burbujeo *(pág. 47)*
  * **7.4.9** Segunda optimización: detectar vector ordenado con un flag *(pág. 47)*
  * **7.4.10** Tercera optimización: ciclos alternados *(pág. 48)*
* **7.5** Matrices *(pág. 49)*: ver nota de fidelidad 3

### Capítulo 8: ARCHIVOS *(pág. 50)*
* **8.1** Estructura de un archivo de datos *(pág. 50)*
  * **8.1.1** Qué es un archivo y medios de almacenamiento secundario; clases de archivos `[cuerpo]`
  * **8.1.2** Archivos planos: registros y campos (ejemplo de una tabla de personas y su aspecto en texto) `[cuerpo]`
  * **8.1.3** Abrir un archivo *(pág. 51)*: canales de comunicación
  * **8.1.4** Leer el archivo *(pág. 51)*
  * **8.1.5** Detectar el final del archivo *(pág. 51)*: función `EOF()` y por qué la primera lectura va antes del ciclo
  * **8.1.6** Guardar datos en un archivo *(pág. 52)*
  * **8.1.7** Cierre de un archivo *(pág. 52)*
* **8.2** Algoritmos típicos *(pág. 53)*
  * **8.2.1** Creación de un archivo *(pág. 53)*: carga desde teclado, validación y grabación
  * **8.2.2** Lectura del archivo creado *(pág. 53)*: respetar el orden de los campos
  * **8.2.3** Trabajar con 2 archivos *(pág. 54)*
    * **8.2.3.1** Ejemplo: clasificación por índice de masa corporal (IMC) cargando un vector y una matriz en memoria `[cuerpo]`
    * **8.2.3.2** Función definida por el usuario para buscar el rango `[cuerpo]`
  * **8.2.4** Corte de control *(pág. 55)*
    * **8.2.4.1** Archivo ordenado por grupos de varios niveles (provincia, sucursal, cargo) `[cuerpo]`
    * **8.2.4.2** Subproceso y funciones auxiliares (carga de provincias, nombre de provincia, nombre del cargo) `[cuerpo]`
    * **8.2.4.3** Leer todos los campos aunque no se usen `[cuerpo]`

---

## 3. Propuesta de ritmo (mía, no viene del manual)

| Capítulo | Duración | Práctica sugerida | Entregable |
|---|---|---|---|
| **1. Presentación** | 1 sem | Instalar PSeInt y ejecutar un primer ejemplo. | Captura del programa funcionando. |
| **2. Introducción** | 1 sem | Generalizar tres enunciados particulares (viga, circunferencia, etc.). | Tres enunciados generales con entradas y salidas. |
| **3. Estructura del programa** | 2 sem | Evaluar a mano expresiones usando las reglas de precedencia. | Hoja de ejercicios resuelta. |
| **4. Comenzando a programar** | 1 sem | Programar la suma y el triángulo, con su diagrama de flujo. | Dos archivos `.psc`. |
| **5. Programación estructurada** | 3 sem | Un ejercicio por cada contador, acumulador y flag. | Carpeta de 6 algoritmos con lote de prueba. |
| **6. Funciones** | 1 sem | Usar funciones de texto y matemáticas en un mismo programa. | Programa de validación de datos. |
| **7. Arreglos** | 3 sem | Cargar, promediar y ordenar un vector con burbujeo optimizado. | Algoritmo de ventas ordenado. |
| **8. Archivos** | 3 sem | Crear un archivo con validación y emitir un informe con corte de control. | Dos algoritmos (carga y reporte). |

Total aproximado: **~15 semanas** a ritmo de 5–8 h/semana.

---

## 4. Notas de fidelidad (qué es verificado y qué es inferido)

1. **Fuente del índice:** el temario sale del índice impreso del manual (páginas 3 y 4) y de la lectura del cuerpo del texto de las 58 páginas. Los temas con `[cuerpo]` los identifiqué yo leyendo el contenido; no tienen entrada propia en el índice.
2. **Páginas con poco texto:** las páginas 1 (portada), 2 (créditos y licencia), 11, 36, 49 y 58 tienen poco texto; las revisé como imágenes y como texto, y no hay contenido oculto en ellas. Las páginas con diagramas de flujo y capturas de pantalla (por ejemplo la 23, 27, 34, 40, 41, 45 y 47) las usé solo para identificar los temas.
3. **Sección vacía:** la entrada **Matrices** (índice y pág. 49) tiene el título y **ningún contenido** debajo; el documento aún está en elaboración. Las matrices solo aparecen de pasada en el ejemplo del IMC (pág. 54, `Dimension IMC_valor[6,2]`) y en la analogía de los cajones (pág. 38).
4. **Elementos que el manual usa sin presentarlos formalmente (observación mía):** la instrucción `Mostrar` aparece desde la pág. 34, pero la tabla de palabras reservadas (pág. 13) solo menciona `Escribir`; tampoco explica `Sin Saltar`, `Con Paso` ni las funciones y subprocesos definidos por el usuario (`Funcion`, `SubProceso`, `Por Referencia`), que se usan en las págs. 55 a 58. Si lo dictas como curso, conviene añadir una unidad propia sobre subprogramas.
5. **Posibles errores del manual (verificables):** en la pág. 57 el ciclo usa `eof(#1)` mientras el archivo se abrió como `#2`; en la pág. 17 el paso 2 del ejemplo escribe `v1` donde la fórmula usa `vi`; y en la pág. 35 `CONVERTIRATEXTO` dice devolver «una variable numérica» aunque devuelve texto. No los corregí en el temario porque describo lo que el manual contiene.
6. **Antigüedad:** el manual es de 2015 y se basa en la versión de PSeInt del 07/04/2015. Las pantallas y algunas funciones de PSeInt pueden haber cambiado desde entonces; verifícalo antes de usar las capturas en un curso.
7. **Licencia (importante si lo vas a publicar o cobrar):** la página 2 indica que la obra está bajo **Creative Commons Atribución-NoComercial-CompartirIgual 4.0 Internacional**. En términos generales eso exige dar crédito al autor (Lic. Ricardo Saucedo), no usarla con fines comerciales y compartir cualquier adaptación bajo la misma licencia. Un temario derivado del manual podría considerarse una adaptación. Si piensas **cobrar el curso**, verifica los términos en el enlace de la licencia. Esto no es asesoría legal.
8. **Las partes, duraciones y prácticas** son decisiones de diseño mías; no vienen del manual.
