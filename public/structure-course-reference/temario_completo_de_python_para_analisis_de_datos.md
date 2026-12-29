# Python para Análisis de Datos: Roadmap Completo (*Python for Data Analysis*)

> **Propósito:** Guía estructurada y autoguiada diseñada para documentación estática (**MkDocs** / **Astro**), cubriendo desde fundamentos de Python y Jupyter hasta computación vectorial, limpieza de datos, visualización, agregación y series temporales a partir del índice de `Python-for-Data-Analysis.pdf`.

---

## 1. Mapa de Ruta (Diagrama en Texto Plano)

```text
[PYTHON PARA ANÁLISIS DE DATOS — Índice Completo (Python-for-Data-Analysis.pdf)]
        │
        ▼
[Prefacio (p. xi) — Contexto y lectura inicial]
        │
        ▼
[Capítulo 1: Preliminaries (p. 1) — ~1 semana]
        │
        ▼
[Capítulo 2: Python Language Basics, IPython, and Jupyter Notebooks (p. 17) — ~2 semanas]
        │
        ▼
[Capítulo 3: Built-In Data Structures, Functions, and Files (p. 47) — ~2 semanas]
        │
        ▼
[Capítulo 4: NumPy Basics: Arrays and Vectorized Computation (p. 83) — ~3 semanas]
        │
        ▼
[Capítulo 5: Getting Started with pandas (p. 123) — ~3–4 semanas]
        │
        ▼
[Capítulo 6: Data Loading, Storage, and File Formats (p. 175) — ~2 semanas]
        │
        ▼
[Capítulo 7: Data Cleaning and Preparation (p. 203) — ~3 semanas]
        │
        ▼
[Capítulo 8: Data Wrangling: Join, Combine, and Reshape (p. 247) — ~2–3 semanas]
        │
        ▼
[Capítulo 9: Plotting and Visualization (p. 281) — ~2–3 semanas]
        │
        ▼
[Capítulo 10: Data Aggregation and Group Operations (p. 319) — ~2–3 semanas]
        │
        ▼
[Capítulo 11: Time Series (p. 357) — ~2–3 semanas]
```

---

## 2. Índice Decimal Completo

### Prefacio *(p. xi)*
* **0.1** Preface *(p. xi)*

### Capítulo 1: Preliminaries *(p. 1 — Duración estimada: 1 semana)*
* **1.1** What Is This Book About? *(p. 1)*
  * **1.1.1** What Kinds of Data? *(p. 1)*
* **1.2** Why Python for Data Analysis? *(p. 2)*
  * **1.2.1** Python as Glue *(p. 3)*
  * **1.2.2** Solving the “Two-Language” Problem *(p. 3)*
  * **1.2.3** Why Not Python? *(p. 3)*
* **1.3** Essential Python Libraries *(p. 4)*
  * **1.3.1** NumPy *(p. 4)*
  * **1.3.2** pandas *(p. 5)*
  * **1.3.3** matplotlib *(p. 6)*
  * **1.3.4** IPython and Jupyter *(p. 6)*
  * **1.3.5** SciPy *(p. 7)*
  * **1.3.6** scikit-learn *(p. 8)*
  * **1.3.7** statsmodels *(p. 8)*
  * **1.3.8** Other Packages *(p. 9)*
* **1.4** Installation and Setup *(p. 9)*
  * **1.4.1** Miniconda on Windows *(p. 9)*
  * **1.4.2** GNU/Linux *(p. 10)*
  * **1.4.3** Miniconda on macOS *(p. 11)*
  * **1.4.4** Installing Necessary Packages *(p. 11)*
  * **1.4.5** Integrated Development Environments and Text Editors *(p. 12)*
* **1.5** Community and Conferences *(p. 13)*
* **1.6** Navigating This Book *(p. 14)*
  * **1.6.1** Code Examples *(p. 15)*
  * **1.6.2** Data for Examples *(p. 15)*
  * **1.6.3** Import Conventions *(p. 16)*

### Capítulo 2: Python Language Basics, IPython, and Jupyter Notebooks *(p. 17 — Duración estimada: 2 semanas)*
* **2.1** The Python Interpreter *(p. 18)*
* **2.2** IPython Basics *(p. 19)*
  * **2.2.1** Running the IPython Shell *(p. 19)*
  * **2.2.2** Running the Jupyter Notebook *(p. 20)*
  * **2.2.3** Tab Completion *(p. 23)*
  * **2.2.4** Introspection *(p. 25)*
* **2.3** Python Language Basics *(p. 26)*
  * **2.3.1** Language Semantics *(p. 26)*
  * **2.3.2** Scalar Types *(p. 34)*
  * **2.3.3** Control Flow *(p. 42)*
* **2.4** Conclusion *(p. 45)*

### Capítulo 3: Built-In Data Structures, Functions, and Files *(p. 47 — Duración estimada: 2 semanas)*
* **3.1** Data Structures and Sequences *(p. 47)*
  * **3.1.1** Tuple *(p. 47)*
  * **3.1.2** List *(p. 51)*
  * **3.1.3** Dictionary *(p. 55)*
  * **3.1.4** Set *(p. 59)*
  * **3.1.5** Built-In Sequence Functions *(p. 62)*
  * **3.1.6** List, Set, and Dictionary Comprehensions *(p. 63)*
* **3.2** Functions *(p. 65)*
  * **3.2.1** Namespaces, Scope, and Local Functions *(p. 67)*
  * **3.2.2** Returning Multiple Values *(p. 68)*
  * **3.2.3** Functions Are Objects *(p. 69)*
  * **3.2.4** Anonymous (Lambda) Functions *(p. 70)*
  * **3.2.5** Generators *(p. 71)*
  * **3.2.6** Errors and Exception Handling *(p. 74)*
* **3.3** Files and the Operating System *(p. 76)*
  * **3.3.1** Bytes and Unicode with Files *(p. 80)*
* **3.4** Conclusion *(p. 82)*

### Capítulo 4: NumPy Basics: Arrays and Vectorized Computation *(p. 83 — Duración estimada: 3 semanas)*
* **4.1** The NumPy ndarray: A Multidimensional Array Object *(p. 85)*
  * **4.1.1** Creating ndarrays *(p. 86)*
  * **4.1.2** Data Types for ndarrays *(p. 88)*
  * **4.1.3** Arithmetic with NumPy Arrays *(p. 91)*
  * **4.1.4** Basic Indexing and Slicing *(p. 92)*
  * **4.1.5** Boolean Indexing *(p. 97)*
  * **4.1.6** Fancy Indexing *(p. 100)*
  * **4.1.7** Transposing Arrays and Swapping Axes *(p. 102)*
* **4.2** Pseudorandom Number Generation *(p. 103)*
* **4.3** Universal Functions: Fast Element-Wise Array Functions *(p. 105)*
* **4.4** Array-Oriented Programming with Arrays *(p. 108)*
  * **4.4.1** Expressing Conditional Logic as Array Operations *(p. 110)*
  * **4.4.2** Mathematical and Statistical Methods *(p. 111)*
  * **4.4.3** Methods for Boolean Arrays *(p. 113)*
  * **4.4.4** Sorting *(p. 114)*
  * **4.4.5** Unique and Other Set Logic *(p. 115)*
* **4.5** File Input and Output with Arrays *(p. 116)*
* **4.6** Linear Algebra *(p. 116)*
* **4.7** Example: Random Walks *(p. 118)*
  * **4.7.1** Simulating Many Random Walks at Once *(p. 120)*
* **4.8** Conclusion *(p. 121)*

### Capítulo 5: Getting Started with pandas *(p. 123 — Duración estimada: 3–4 semanas)*
* **5.1** Introduction to pandas Data Structures *(p. 124)*
  * **5.1.1** Series *(p. 124)*
  * **5.1.2** DataFrame *(p. 129)*
  * **5.1.3** Index Objects *(p. 136)*
* **5.2** Essential Functionality *(p. 138)*
  * **5.2.1** Reindexing *(p. 138)*
  * **5.2.2** Dropping Entries from an Axis *(p. 141)*
  * **5.2.3** Indexing, Selection, and Filtering *(p. 142)*
  * **5.2.4** Arithmetic and Data Alignment *(p. 152)*
  * **5.2.5** Function Application and Mapping *(p. 158)*
  * **5.2.6** Sorting and Ranking *(p. 160)*
  * **5.2.7** Axis Indexes with Duplicate Labels *(p. 164)*
* **5.3** Summarizing and Computing Descriptive Statistics *(p. 165)*
  * **5.3.1** Correlation and Covariance *(p. 168)*
  * **5.3.2** Unique Values, Value Counts, and Membership *(p. 170)*
* **5.4** Conclusion *(p. 173)*

### Capítulo 6: Data Loading, Storage, and File Formats *(p. 175 — Duración estimada: 2 semanas)*
* **6.1** Reading and Writing Data in Text Format *(p. 175)*
  * **6.1.1** Reading Text Files in Pieces *(p. 182)*
  * **6.1.2** Writing Data to Text Format *(p. 184)*
  * **6.1.3** Working with Other Delimited Formats *(p. 185)*
  * **6.1.4** JSON Data *(p. 187)*
  * **6.1.5** XML and HTML: Web Scraping *(p. 189)*
* **6.2** Binary Data Formats *(p. 193)*
  * **6.2.1** Reading Microsoft Excel Files *(p. 194)*
  * **6.2.2** Using HDF5 Format *(p. 195)*
* **6.3** Interacting with Web APIs *(p. 197)*
* **6.4** Interacting with Databases *(p. 199)*
* **6.5** Conclusion *(p. 201)*

### Capítulo 7: Data Cleaning and Preparation *(p. 203 — Duración estimada: 3 semanas)*
* **7.1** Handling Missing Data *(p. 203)*
  * **7.1.1** Filtering Out Missing Data *(p. 205)*
  * **7.1.2** Filling In Missing Data *(p. 207)*
* **7.2** Data Transformation *(p. 209)*
  * **7.2.1** Removing Duplicates *(p. 209)*
  * **7.2.2** Transforming Data Using a Function or Mapping *(p. 211)*
  * **7.2.3** Replacing Values *(p. 212)*
  * **7.2.4** Renaming Axis Indexes *(p. 214)*
  * **7.2.5** Discretization and Binning *(p. 215)*
  * **7.2.6** Detecting and Filtering Outliers *(p. 217)*
  * **7.2.7** Permutation and Random Sampling *(p. 219)*
  * **7.2.8** Computing Indicator/Dummy Variables *(p. 221)*
* **7.3** Extension Data Types *(p. 224)*
* **7.4** String Manipulation *(p. 227)*
  * **7.4.1** Python Built-In String Object Methods *(p. 227)*
  * **7.4.2** Regular Expressions *(p. 229)*
  * **7.4.3** String Functions in pandas *(p. 232)*
* **7.5** Categorical Data *(p. 235)*
  * **7.5.1** Background and Motivation *(p. 236)*
  * **7.5.2** Categorical Extension Type in pandas *(p. 237)*
  * **7.5.3** Computations with Categoricals *(p. 240)*
  * **7.5.4** Categorical Methods *(p. 242)*
* **7.6** Conclusion *(p. 245)*

### Capítulo 8: Data Wrangling: Join, Combine, and Reshape *(p. 247 — Duración estimada: 2–3 semanas)*
* **8.1** Hierarchical Indexing *(p. 247)*
  * **8.1.1** Reordering and Sorting Levels *(p. 250)*
  * **8.1.2** Summary Statistics by Level *(p. 251)*
  * **8.1.3** Indexing with a DataFrame’s columns *(p. 252)*
* **8.2** Combining and Merging Datasets *(p. 253)*
  * **8.2.1** Database-Style DataFrame Joins *(p. 254)*
  * **8.2.2** Merging on Index *(p. 259)*
  * **8.2.3** Concatenating Along an Axis *(p. 263)*
  * **8.2.4** Combining Data with Overlap *(p. 268)*
* **8.3** Reshaping and Pivoting *(p. 270)*
  * **8.3.1** Reshaping with Hierarchical Indexing *(p. 270)*
  * **8.3.2** Pivoting “Long” to “Wide” Format *(p. 273)*
  * **8.3.3** Pivoting “Wide” to “Long” Format *(p. 277)*
* **8.4** Conclusion *(p. 279)*

### Capítulo 9: Plotting and Visualization *(p. 281 — Duración estimada: 2–3 semanas)*
* **9.1** A Brief matplotlib API Primer *(p. 282)*
  * **9.1.1** Figures and Subplots *(p. 283)*
  * **9.1.2** Colors, Markers, and Line Styles *(p. 288)*
  * **9.1.3** Ticks, Labels, and Legends *(p. 290)*
  * **9.1.4** Annotations and Drawing on a Subplot *(p. 294)*
  * **9.1.5** Saving Plots to File *(p. 296)*
  * **9.1.6** matplotlib Configuration *(p. 297)*
* **9.2** Plotting with pandas and seaborn *(p. 298)*
  * **9.2.1** Line Plots *(p. 298)*
  * **9.2.2** Bar Plots *(p. 301)*
  * **9.2.3** Histograms and Density Plots *(p. 309)*
  * **9.2.4** Scatter or Point Plots *(p. 311)*
  * **9.2.5** Facet Grids and Categorical Data *(p. 314)*
* **9.3** Other Python Visualization Tools *(p. 317)*
* **9.4** Conclusion *(p. 317)*

### Capítulo 10: Data Aggregation and Group Operations *(p. 319 — Duración estimada: 2–3 semanas)*
* **10.1** How to Think About Group Operations *(p. 320)*
  * **10.1.1** Iterating over Groups *(p. 324)*
  * **10.1.2** Selecting a Column or Subset of Columns *(p. 326)*
  * **10.1.3** Grouping with Dictionaries and Series *(p. 327)*
  * **10.1.4** Grouping with Functions *(p. 328)*
  * **10.1.5** Grouping by Index Levels *(p. 328)*
* **10.2** Data Aggregation *(p. 329)*
  * **10.2.1** Column-Wise and Multiple Function Application *(p. 331)*
  * **10.2.2** Returning Aggregated Data Without Row Indexes *(p. 335)*
* **10.3** Apply: General split-apply-combine *(p. 335)*
  * **10.3.1** Suppressing the Group Keys *(p. 338)*
  * **10.3.2** Quantile and Bucket Analysis *(p. 338)*
  * **10.3.3** Example: Filling Missing Values with Group-Specific Values *(p. 340)*
  * **10.3.4** Example: Random Sampling and Permutation *(p. 343)*
  * **10.3.5** Example: Group Weighted Average and Correlation *(p. 344)*
  * **10.3.6** Example: Group-Wise Linear Regression *(p. 347)*
* **10.4** Group Transforms and “Unwrapped” GroupBys *(p. 347)*
* **10.5** Pivot Tables and Cross-Tabulation *(p. 351)*
  * **10.5.1** Cross-Tabulations: Crosstab *(p. 354)*
* **10.6** Conclusion *(p. 355)*

### Capítulo 11: Time Series *(p. 357 — Duración estimada: 2–3 semanas)*
* **11.1** Date and Time Data Types and Tools *(p. 358)*
  * **11.1.1** Converting Between String and Datetime *(p. 359)*
* **11.2** Time Series Basics *(p. 361)*
  * **11.2.1** Indexing, Selection, Subsetting *(p. 363)*
  * **11.2.2** Time Series with Duplicate Indices *(p. 365)*
* **11.3** Date Ranges, Frequencies, and Shifting *(p. 366)*
  * **11.3.1** Generating Date Ranges *(p. 367)*
  * **11.3.2** Frequencies and Date Offsets *(p. 370)*
  * **11.3.3** Shifting (Leading and Lagging) *(p. 370+)*

---

## 3. Análisis de Tiempos, Prácticas y Tareas

El bloque de los Capítulos 1–11 con ritmo autoguiado (~5–8 h/semana entre lectura, notebooks y práctica) suma aproximadamente **24–31 semanas**.

| Capítulo | Duración sugerida | Práctica de laboratorio sugerida | Tarea / entregable para el alumno |
|---|---|---|---|
| **1. Preliminaries** | 1 semana | Instalar entorno con Miniconda/Jupyter y verificar imports estándar (`np`, `pd`, `plt`). | Captura o notebook de verificación de entorno y datasets de ejemplo. |
| **2. Python Language Basics, IPython, and Jupyter Notebooks** | 2 semanas | Practicar autocompletado, introspección, tipos escalares y flujo de control en celdas. | Notebook con ejercicios resueltos de sintaxis y control de flujo. |
| **3. Built-In Data Structures, Functions, and Files** | 2 semanas | Construir comprehensions, generadores, manejo de excepciones y lectura/escritura de archivos. | Script/notebook de procesamiento de archivos de texto con manejo de errores. |
| **4. NumPy Basics: Arrays and Vectorized Computation** | 3 semanas | Vectorizar operaciones, indexación booleana/fancy, álgebra lineal y simulación de caminatas aleatorias. | Notebook de simulación comparando bucles vs. operaciones vectorizadas. |
| **5. Getting Started with pandas** | 3–4 semanas | Crear `Series`/`DataFrame`, reindexar, alinear datos, ordenar, rankear y calcular estadísticas descriptivas. | Reporte exploratorio inicial sobre un dataset tabular. |
| **6. Data Loading, Storage, and File Formats** | 2 semanas | Leer/escribir CSV, JSON, XML/HTML, Excel, HDF5, consumir una API y consultar una base de datos. | Pipeline de ingesta multi-formato exportado a un formato limpio. |
| **7. Data Cleaning and Preparation** | 3 semanas | Tratar nulos, duplicados, outliers, discretización, variables dummy, regex y categorías. | Notebook de limpieza con bitácora de transformaciones antes/después. |
| **8. Data Wrangling: Join, Combine, and Reshape** | 2–3 semanas | Aplicar multi-índice, merges tipo SQL, concatenación, `combine_first`, `stack`/`unstack` y pivots. | Dataset integrado y remodelado (formato *long* y *wide*) documentado. |
| **9. Plotting and Visualization** | 2–3 semanas | Diseñar subplots, anotaciones, estilos y gráficos con `matplotlib`, `pandas` y `seaborn`. | Lámina de visualizaciones exportadas en alta resolución con leyenda y título. |
| **10. Data Aggregation and Group Operations** | 2–3 semanas | Ejecutar `groupby`, agregaciones múltiples, `apply`, transforms, tablas dinámicas y crosstabs. | Notebook de análisis por segmentos con regresión o promedios ponderados. |
| **11. Time Series** | 2–3 semanas | Parsear fechas, manejar índices duplicados, generar rangos, offsets y desplazamientos (`shift`). | Notebook de análisis temporal con validación de frecuencias y desfases. |

---

## 4. Propuesta de Evaluación Sin Backend (Costo $0 en Web Estática)

Para que tu audiencia **no se sienta sola** y pueda practicar tipo *W3Schools* sin que tengas que pagar servidores, montar un CRUD ni mantener APIs de IA, puedes resolver todo en el navegador del usuario (**100% estático**):

1. **Quizzes interactivos con puntuación en el cliente (JS/JSON):**
   * En **Astro** (o con un pequeño script en **MkDocs**), guardas las preguntas, opciones, respuestas correctas y explicaciones en un archivo `.json`.
   * El navegador calcula el puntaje al instante y muestra *por qué* cada opción es correcta o incorrecta (retroalimentación inmediata).
   * Puedes usar `localStorage` para que el alumno vea su progreso y su puntaje guardado aunque cierre la pestaña.
2. **Laboratorio Python real en el navegador (sin servidor):**
   * Integra **Pyodide** o **JupyterLite** directamente en una página estática para ejecutar `numpy`, `pandas` y `matplotlib` en memoria.
   * El usuario escribe su código, lo ejecuta en su propio navegador y comparas métricas o salidas esperadas para darle un *"¡Correcto!"* o una pista.
3. **Autoevaluación guiada con bloques desplegables:**
   * Usa `<details><summary>Ver solución y explicación</summary>...</details>` en Markdown (en MkDocs también funcionan los *admonitions* colapsables `??? tip`) debajo de cada laboratorio.
4. **Rúbricas y checklist descargables para proyectos:**
   * Para las unidades de limpieza, modelado/wrangling y visualización, incluye una **lista de verificación (rubric)** para que el estudiante valide su propio entregable.
5. **Comunidad opcional a costo $0:**
   * Puedes incrustar **Giscus** (comentarios basados en *GitHub Discussions*) al final de cada lección para que los alumnos compartan sus notebooks, dudas y capturas sin que tú mantengas una base de datos.