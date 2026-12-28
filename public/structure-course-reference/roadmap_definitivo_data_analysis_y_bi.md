# Fundamentos de Data Analysis y Business Intelligence: Roadmap Definitivo (fusión BI Analyst + Data Analyst)

> **Propósito:** Ruta única, sin duplicidad y en orden secuencial, que fusiona los roadmaps **BI Analyst** y **Data Analyst** (roadmap.sh). Primero se construye el criterio (qué son los datos, cómo se limpian, se describen, se visualizan y se interpretan) y después se aplica en herramientas (Excel, SQL, Python/R, Power BI, etc.), de modo que cambiar de herramienta sea solo aprender su sintaxis.
>
> **Etiquetas de origen:** `[BI]` = solo aparece en el roadmap BI Analyst · `[DA]` = solo en Data Analyst · `[BI+DA]` = aparece en ambos y aquí se enseña **una sola vez**. Las etiquetas están para que verifiques la cobertura; puedes quitarlas al publicar.
>
> **Nota de redacción:** los títulos de módulos y las agrupaciones están redactados con mis propias palabras; los nombres de conceptos técnicos (p. ej. *p-value*, *Star Schema*) se mantienen porque son terminología estándar.

---

## 1. Mapa de Ruta (Diagrama en Texto Plano)

```text
[FUNDAMENTOS DE DATA ANALYSIS + BUSINESS INTELLIGENCE — de cero a avanzado]
        │
        ▼
╔═ PARTE A · FUNDAMENTOS CONCEPTUALES (independientes de la herramienta) ═╗
  [M1  Introducción a la analítica y al BI — 1 sem]
        ▼
  [M2  Fundamentos de los datos — 2 sem]
        ▼
  [M3  Fundamentos de negocio para BI — 2 sem]
        ▼
  [M4  Recolección y almacenamiento de datos — 2 sem]
        ▼
  [M5  Calidad, limpieza y transformación — 2 sem]
        ▼
  [M6  Estadística descriptiva — 2 sem]
        ▼
  [M7  Fundamentos de visualización — 3 sem]
        ▼
  [M8  Análisis Exploratorio de Datos (EDA) — 2 sem]
        ▼
  [M9  Estadística inferencial — 3 sem]
╚══════════════════════════════════════════════════════════════════════════╝
        │
        ▼
╔═ PARTE B · PUENTE A HERRAMIENTAS (aplicar lo aprendido) ═╗
  [M10 Hoja de cálculo (Excel) — 3 sem]
        ▼
  [M11 SQL para análisis — 4 sem]
        ▼
  [M12 Python y R para análisis — 4 sem]
        ▼
  [M13 Plataformas de BI y diseño de dashboards — 3 sem]
╚══════════════════════════════════════════════════════════╝
        │
        ▼
╔═ PARTE C · ARQUITECTURA Y MODELADO PARA BI ═╗
  [M14 Modelado de datos para BI — 2 sem]
        ▼
  [M15 Arquitecturas de datos y nube — 2 sem]
        ▼
  [M16 ETL y pipelines de datos — 2 sem]
╚═════════════════════════════════════════════╝
        │
        ▼
╔═ PARTE D · TÉCNICAS ANALÍTICAS AVANZADAS ═╗
  [M17 Técnicas de BI (A/B, cohortes, series de tiempo) — 3 sem]
        ▼
  [M18 Machine Learning — 3 sem]
        ▼
  [M19 Big Data — 2 sem]
        ▼
  [M20 Deep Learning (opcional) — 2 sem]
╚═══════════════════════════════════════════╝
        │
        ▼
╔═ PARTE E · APLICACIÓN, COMUNICACIÓN Y RESPONSABILIDAD ═╗
  [M21 Comunicación y habilidades profesionales — 3 sem]
        ▼
  [M22 Gobierno de datos y ética — 2 sem]
        ▼
  [M23 Aplicaciones por industria — 2 sem]
╚════════════════════════════════════════════════════════╝
        │
        ▼
╔═ PARTE F · INTEGRACIÓN Y CARRERA ═╗
  [M24 Proyecto integrador y portafolio — 4 sem]
        ▼
  [M25 Desarrollo profesional y certificaciones — 2 sem]
╚═══════════════════════════════════╝
```

---

## 2. Índice Decimal Completo

# PARTE A — FUNDAMENTOS CONCEPTUALES

### Módulo 1: INTRODUCCIÓN A LA ANALÍTICA Y AL BI *(Duración: 1 semana)*
* **1.1** ¿Qué es la analítica de datos? `[DA]`
* **1.2** ¿Qué es Business Intelligence (BI)? `[BI]`
  * **1.2.1** Por qué importa el BI `[BI]`
* **1.3** Tipos de análisis de datos `[BI+DA]`
  * **1.3.1** Análisis descriptivo
  * **1.3.2** Análisis diagnóstico
  * **1.3.3** Análisis predictivo
  * **1.3.4** Análisis prescriptivo
* **1.4** El flujo de trabajo analítico: conceptos clave `[DA]`
  * **1.4.1** Recolección
  * **1.4.2** Limpieza
  * **1.4.3** Exploración
  * **1.4.4** Visualización
  * **1.4.5** Análisis estadístico
  * **1.4.6** Machine Learning
* **1.5** El rol del analista de BI `[BI]`
  * **1.5.1** Responsabilidades
  * **1.5.2** BI Analyst vs. otros roles (analista de datos, científico de datos, etc.)
  * **1.5.3** Habilidades requeridas (mapa general de la ruta)
* **1.6** Cómo recorrer esta ruta: fundamentos primero, herramientas después `[BI+DA]`

### Módulo 2: FUNDAMENTOS DE LOS DATOS *(Duración: 2 semanas)*
* **2.1** ¿Qué son los datos? `[BI]`
* **2.2** Tipos de datos según su naturaleza `[BI]`
  * **2.2.1** Analógicos vs. digitales
  * **2.2.2** Estructurados
  * **2.2.3** Semiestructurados
  * **2.2.4** No estructurados
* **2.3** Variables y tipos de datos `[BI]`
  * **2.3.1** Categóricas vs. numéricas
  * **2.3.2** Discretas vs. continuas
* **2.4** Fuentes de datos `[BI]`
  * **2.4.1** Bases de datos
  * **2.4.2** Web
  * **2.4.3** Aplicaciones móviles
  * **2.4.4** Nube
  * **2.4.5** APIs
  * **2.4.6** IoT
* **2.5** Formatos de datos `[BI+DA]`
  * **2.5.1** CSV
  * **2.5.2** JSON
  * **2.5.3** XML
  * **2.5.4** Excel
  * **2.5.5** Otros formatos

### Módulo 3: FUNDAMENTOS DE NEGOCIO PARA BI *(Duración: 2 semanas)*
* **3.1** Funciones clave de un negocio `[BI]`
  * **3.1.1** Finanzas
  * **3.1.2** Marketing
  * **3.1.3** Operaciones
  * **3.1.4** Recursos Humanos
* **3.2** Tipos de operaciones de BI `[BI]`
  * **3.2.1** BI estratégico
  * **3.2.2** BI táctico
  * **3.2.3** BI operativo
* **3.3** Métricas y KPIs `[BI]`
* **3.4** Identificación de stakeholders `[BI]`

### Módulo 4: RECOLECCIÓN Y ALMACENAMIENTO DE DATOS *(Duración: 2 semanas)*
* **4.1** Recolección de datos: panorama `[DA]`
* **4.2** Almacenamiento de datos: soluciones de almacenamiento `[DA]`
  * **4.2.1** Bases de datos como fuente y como almacén `[BI+DA]`
  * **4.2.2** Archivos planos (CSV) `[DA]`
* **4.3** Obtención desde APIs `[BI+DA]` *(concepto; la sintaxis se ve en M12)*
* **4.4** Web scraping `[DA]` *(concepto; la sintaxis se ve en M12)*

### Módulo 5: CALIDAD, LIMPIEZA Y TRANSFORMACIÓN DE DATOS *(Duración: 2 semanas)*
* **5.1** Calidad de datos: dimensiones `[BI]`
  * **5.1.1** Relevancia
  * **5.1.2** Oportunidad (timeliness)
  * **5.1.3** Accesibilidad
  * **5.1.4** Interpretabilidad
  * **5.1.5** Exactitud
  * **5.1.6** Coherencia
* **5.2** Valores faltantes (manejo de datos incompletos) `[BI+DA]`
* **5.3** Duplicados `[BI+DA]`
* **5.4** Valores atípicos (outliers) `[BI+DA]`
* **5.5** Técnicas de transformación de datos `[BI+DA]`
  * **5.5.1** Estandarización `[BI]`
* **5.6** Panorama de herramientas de limpieza (Excel, Pandas, dplyr, SQL) `[BI+DA]` *(la práctica se hace en M10–M12)*

### Módulo 6: ESTADÍSTICA DESCRIPTIVA *(Duración: 2 semanas)*
* **6.1** Tendencia central `[BI+DA]`
  * **6.1.1** Media / promedio
  * **6.1.2** Mediana
  * **6.1.3** Moda
* **6.2** Dispersión `[BI+DA]`
  * **6.2.1** Rango
  * **6.2.2** Varianza
  * **6.2.3** Desviación estándar (STD)
  * **6.2.4** Rango intercuartílico (IQR) `[BI]`
* **6.3** Distribución `[BI+DA]`
  * **6.3.1** Forma de la distribución
  * **6.3.2** Asimetría (skewness)
  * **6.3.3** Curtosis (kurtosis)
* **6.4** Generación de estadísticas resumen `[DA]`

### Módulo 7: FUNDAMENTOS DE VISUALIZACIÓN DE DATOS *(Duración: 3 semanas)*
* **7.1** Principios de visualización `[BI]`
  * **7.1.1** Categorías de gráficos
  * **7.1.2** Principios de diseño
  * **7.1.3** Teoría del color
* **7.2** Gráficos fundamentales `[BI+DA]`
  * **7.2.1** Gráfico de barras (bar chart / barplot)
  * **7.2.2** Gráfico de líneas
  * **7.2.3** Diagrama de dispersión (scatter plot)
  * **7.2.4** Histograma
  * **7.2.5** Mapa de calor (heatmap)
  * **7.2.6** Gráficos apilados (stacked) `[DA]`
  * **7.2.7** Gráficos de embudo (funnel) `[DA]`
  * **7.2.8** Gráficos circulares (pie) `[DA]`
  * **7.2.9** Mapas geográficos `[BI]`
* **7.3** Visualización de distribuciones `[DA]`
* **7.4** Buenas prácticas de visualización `[BI]`
  * **7.4.1** Gráficos engañosos (misleading charts)
  * **7.4.2** Accesibilidad
  * **7.4.3** Adaptabilidad a móviles (mobile-responsiveness)

### Módulo 8: ANÁLISIS EXPLORATORIO DE DATOS (EDA) *(Duración: 2 semanas)*
* **8.1** Concepto y objetivos del EDA `[BI]`
* **8.2** EDA como integración de lo aprendido: limpiar (M5) → resumir (M6) → visualizar (M7) `[BI+DA]`
* **8.3** Exploración dirigida a las preguntas de negocio (conecta con M3) `[BI+DA]`

### Módulo 9: ESTADÍSTICA INFERENCIAL *(Duración: 3 semanas)*
* **9.1** Población y muestra `[BI]`
* **9.2** Intervalos de confianza `[BI]`
* **9.3** Análisis de correlación `[BI+DA]`
  * **9.3.1** Correlación vs. causalidad `[BI]`
* **9.4** Pruebas de hipótesis `[BI+DA]`
  * **9.4.1** Pruebas estadísticas
  * **9.4.2** p-value
  * **9.4.3** Tipos de error
* **9.5** Análisis de regresión `[BI+DA]`
  * **9.5.1** Regresión lineal
  * **9.5.2** Más allá de la regresión lineal `[BI]`
* **9.6** Cómo analizar relaciones y tomar decisiones basadas en datos `[DA]`

---

# PARTE B — PUENTE A HERRAMIENTAS

### Módulo 10: HOJA DE CÁLCULO (EXCEL) PARA ANÁLISIS Y REPORTES *(Duración: 3 semanas)*
* **10.1** Excel como herramienta de análisis y reporte `[DA]`
* **10.2** Funciones comunes `[DA]`
  * **10.2.1** Lógicas: `IF`
  * **10.2.2** Fechas: `DATEDIF`
  * **10.2.3** Búsqueda: `VLOOKUP` / `HLOOKUP`
  * **10.2.4** Texto: `REPLACE` / `SUBSTITUTE`, `UPPER` / `LOWER` / `PROPER`, `CONCAT`, `TRIM`
  * **10.2.5** Agregación: `SUM`, `AVERAGE`, `COUNT`, `MIN` / `MAX`
* **10.3** Gráficos en Excel (charting) `[DA]`
* **10.4** Tablas dinámicas (Pivot Tables) `[DA]`
* **10.5** Excel para limpieza y transformación `[BI+DA]`

### Módulo 11: SQL PARA ANÁLISIS *(Duración: 4 semanas)*
* **11.1** Fundamentos de SQL `[BI+DA]`
* **11.2** Bases de datos populares `[BI]`
  * **11.2.1** PostgreSQL
  * **11.2.2** MySQL
  * **11.2.3** Oracle
  * **11.2.4** SQLite
* **11.3** Consultas básicas `[BI]`
* **11.4** Consultas avanzadas `[BI]`
* **11.5** Funciones de ventana (Window Functions) `[BI]`
* **11.6** Limpieza de datos con SQL `[BI]`
* **11.7** Rendimiento (Performance) `[BI]`
* **11.8** Profundización recomendada: ruta específica de SQL / Bases de Datos `[BI+DA]`

### Módulo 12: PYTHON Y R PARA ANÁLISIS *(Duración: 4 semanas)*
* **12.1** Elegir y aprender un lenguaje de programación: Python o R `[BI+DA]`
* **12.2** Librerías de manipulación de datos `[DA]`
  * **12.2.1** Pandas (Python)
  * **12.2.2** dplyr (R)
* **12.3** Librerías de visualización `[DA]`
  * **12.3.1** Matplotlib
  * **12.3.2** Seaborn
  * **12.3.3** ggplot2
* **12.4** Limpieza y transformación con librerías (Pandas / dplyr) `[DA]`
* **12.5** Recolección programática: CSV, bases de datos, APIs, web scraping `[DA]`
* **12.6** Generación de estadísticas con código `[DA]`

### Módulo 13: PLATAFORMAS DE BI Y DISEÑO DE DASHBOARDS *(Duración: 3 semanas)*
* **13.1** Plataformas de BI `[BI+DA]`
  * **13.1.1** Power BI
  * **13.1.2** Tableau
  * **13.1.3** Qlik
  * **13.1.4** Looker
* **13.2** Diseño de dashboards `[BI]`
  * **13.2.1** Aplicar principios de diseño, color y accesibilidad (M7) al dashboard
  * **13.2.2** Diseño adaptable a móviles
* **13.3** Cómo elegir herramienta según el caso `[BI+DA]`

---

# PARTE C — ARQUITECTURA Y MODELADO PARA BI

### Módulo 14: MODELADO DE DATOS PARA BI *(Duración: 2 semanas)*
* **14.1** Tablas de hechos vs. tablas de dimensiones `[BI]`
* **14.2** Esquema en estrella (Star) vs. copo de nieve (Snowflake) `[BI]`
* **14.3** Normalización vs. desnormalización `[BI]`
* **14.4** Campos calculados y medidas `[BI]`

### Módulo 15: ARQUITECTURAS DE DATOS Y NUBE *(Duración: 2 semanas)*
* **15.1** Arquitecturas de datos `[BI]`
  * **15.1.1** Data Warehouse
  * **15.1.2** Data Lake
  * **15.1.3** Data Mart
* **15.2** Fundamentos de computación en la nube (Cloud Computing Basics) `[BI]`
* **15.3** Proveedores: AWS, GCP, Azure `[BI]`
* **15.4** Data warehouses en la nube `[BI]`
* **15.5** Ecosistema de BI en la nube `[BI]`

### Módulo 16: ETL Y PIPELINES DE DATOS *(Duración: 2 semanas)*
* **16.1** Fundamentos de ETL `[BI]`
* **16.2** Herramientas de ETL `[BI]`
  * **16.2.1** Airflow
  * **16.2.2** dbt
* **16.3** Diseño de pipelines de datos `[BI]`

---

# PARTE D — TÉCNICAS ANALÍTICAS AVANZADAS

### Módulo 17: TÉCNICAS DE BI Y ANÁLISIS TEMPORAL *(Duración: 3 semanas)*
* **17.1** Pruebas A/B (A/B Testing) `[BI]` *(aplica 9.4)*
* **17.2** Análisis de cohortes `[BI]`
* **17.3** Análisis de series de tiempo `[BI]`
  * **17.3.1** Tendencias y estacionalidad (seasonality trends)
* **17.4** Pronósticos (Forecasting) `[BI]`

### Módulo 18: MACHINE LEARNING *(Duración: 3 semanas)*
* **18.1** Introducción al Machine Learning básico `[BI+DA]`
* **18.2** Tipos de aprendizaje `[BI+DA]`
  * **18.2.1** Supervisado
  * **18.2.2** No supervisado
  * **18.2.3** Por refuerzo
* **18.3** Algoritmos populares `[DA]`
  * **18.3.1** Árboles de decisión
  * **18.3.2** Naive Bayes
  * **18.3.3** K-Means (clustering)
  * **18.3.4** KNN
  * **18.3.5** Regresión logística
* **18.4** Técnicas de evaluación de modelos `[DA]`
* **18.5** ML con el lenguaje elegido (Python / R) `[DA]`

### Módulo 19: BIG DATA *(Duración: 2 semanas)*
* **19.1** Conceptos de Big Data `[DA]`
* **19.2** Procesamiento paralelo `[DA]`
* **19.3** Frameworks de procesamiento de datos `[DA]`
  * **19.3.1** Hadoop
  * **19.3.2** Spark
* **19.4** Técnicas de procesamiento `[DA]`
  * **19.4.1** MPI
  * **19.4.2** MapReduce

### Módulo 20: DEEP LEARNING *(Opcional · Duración: 2 semanas)*
* **20.1** Fundamentos `[DA]`
* **20.2** Redes neuronales `[DA]`
  * **20.2.1** CNN
  * **20.2.2** RNN
* **20.3** Frameworks `[DA]`
  * **20.3.1** TensorFlow
  * **20.3.2** PyTorch
* **20.4** Práctica de entrenamiento de modelos `[DA]`
  * **20.4.1** Reconocimiento de imágenes
  * **20.4.2** Procesamiento de Lenguaje Natural (NLP)

---

# PARTE E — APLICACIÓN, COMUNICACIÓN Y RESPONSABILIDAD

### Módulo 21: COMUNICACIÓN Y HABILIDADES PROFESIONALES *(Duración: 3 semanas)*
* **21.1** Comunicación y storytelling `[BI]`
  * **21.1.1** Marco de storytelling (Storytelling Framework)
  * **21.1.2** Diseño de presentaciones
  * **21.1.3** Redacción de resúmenes ejecutivos
  * **21.1.4** Gestión de stakeholders
  * **21.1.5** Gestión del cambio (Change Management)
* **21.2** Habilidades blandas `[BI]`
  * **21.2.1** Pensamiento crítico
  * **21.2.2** Visión de negocio (Business Acumen)
  * **21.2.3** Gestión de proyectos

### Módulo 22: GOBIERNO DE DATOS Y ÉTICA *(Duración: 2 semanas)*
* **22.1** Linaje de datos (Data Lineage) `[BI]`
* **22.2** Privacidad `[BI]`
  * **22.2.1** GDPR
  * **22.2.2** CCPA
* **22.3** Uso ético de los datos `[BI]`
* **22.4** Reconocimiento de sesgos `[BI]`
  * **22.4.1** Sesgo algorítmico
  * **22.4.2** Estrategias de mitigación

### Módulo 23: APLICACIONES POR INDUSTRIA *(Duración: 2 semanas)*
* **23.1** Finanzas `[BI]`
  * **23.1.1** Analítica de riesgo
  * **23.1.2** CLV (Customer Lifetime Value)
  * **23.1.3** Reportes de cumplimiento (Compliance Reporting)
  * **23.1.4** Detección de fraude
  * **23.1.5** Desempeño financiero
* **23.2** Retail y e-commerce `[BI]`
  * **23.2.1** Desempeño de ventas
  * **23.2.2** Campañas de marketing
  * **23.2.3** Optimización de inventario
  * **23.2.4** Analítica de cadena de suministro
* **23.3** Salud (Healthcare) `[BI]`
  * **23.3.1** Gestión de pacientes
  * **23.3.2** Reportes de cumplimiento
  * **23.3.3** Eficiencia hospitalaria
  * **23.3.4** Salud pública
* **23.4** Manufactura `[BI]`
  * **23.4.1** Eficiencia de producción
  * **23.4.2** Mantenimiento predictivo
  * **23.4.3** Control de calidad
  * **23.4.4** Optimización de la cadena de suministro

---

# PARTE F — INTEGRACIÓN Y CARRERA

### Módulo 24: PROYECTO INTEGRADOR Y PORTAFOLIO *(Duración: 4 semanas)*
* **24.1** Proyecto de analítica de principio a fin (End-to-End Analytics Project) `[BI]`
* **24.2** Construcción del portafolio `[BI+DA]`
  * **24.2.1** Diseño de dashboard para el portafolio `[BI]`
  * **24.2.2** Proyectos de ejemplo: predicción de tendencias de ventas, segmentación de clientes `[DA]`
* **24.3** Competencias de datos: BI Competitions y Kaggle `[BI+DA]`
* **24.4** Proyectos de código abierto (Open-Source Projects) `[BI]`

### Módulo 25: DESARROLLO PROFESIONAL Y CERTIFICACIONES *(Duración: 2 semanas)*
* **25.1** Aprendizaje continuo `[BI+DA]`
  * **25.1.1** Cursos y certificaciones en línea (Coursera, edX, Udemy, DataCamp) `[DA]`
  * **25.1.2** Certificaciones `[BI]`
  * **25.1.3** Mantenerse actualizado `[DA]`
* **25.2** Comunidad y networking `[BI+DA]`
  * **25.2.1** Comunidades de BI
  * **25.2.2** Conferencias y webinars
  * **25.2.3** Networking y mentoría
* **25.3** Preparación laboral `[BI]`
  * **25.3.1** Optimización del currículum
  * **25.3.2** Preparación de entrevistas
  * **25.3.3** Presentación del portafolio
  * **25.3.4** Estrategias de negociación salarial
* **25.4** Rutas relacionadas para seguir creciendo: SQL, Python, Ciencia de Datos / IA, Prompt Engineering `[BI+DA]`

---

## 3. Mapa de Fusión: dónde quedó cada tema duplicado

| Tema repetido en ambos PDFs | Dónde aparecía | Dónde se enseña (una sola vez) |
|---|---|---|
| Tipos de análisis (descriptivo, diagnóstico, predictivo, prescriptivo) | BI y DA | **1.3** |
| Estadística descriptiva (tendencia central, dispersión, distribución, asimetría, curtosis) | BI y DA | **M6** |
| Pruebas de hipótesis, correlación, regresión | BI y DA | **M9** |
| Valores faltantes, duplicados, outliers, transformación | BI y DA | **M5** (práctica en M10–M12) |
| Gráficos (barras, líneas, dispersión, histograma, heatmap) | BI y DA | **7.2** |
| Excel, Pandas, dplyr como herramientas de limpieza | BI y DA | Conceptos en **5.6**, práctica en **10.5 / 11.6 / 12.4** |
| SQL | BI y DA | **M11** |
| Python / R | BI y DA | **M12** |
| Power BI / Tableau (y Qlik, Looker) | BI y DA | **13.1** |
| Fuentes y formatos de datos (CSV, JSON, APIs, bases de datos) | BI y DA | **M2** (qué son) → **M4** (cómo obtenerlos) |
| Machine Learning (supervisado / no supervisado / refuerzo) | BI (básico) y DA (avanzado) | **M18** (un solo módulo, de básico a avanzado) |
| Portafolio, redes, certificaciones, cursos | BI y DA | **M24–M25** |
| Rutas relacionadas (SQL, Python, IA y Ciencia de Datos) | BI y DA | **25.4** |
| Diseño de dashboards | BI (en dos secciones) | **13.2** (aplicado) y **24.2.1** (portafolio) |

---

## 4. Análisis de Tiempos, Prácticas y Tareas

*(Duraciones y prácticas son una **propuesta mía**, no vienen de los PDFs; ajústalas a tu audiencia. Ritmo supuesto: ~5–8 h/semana. Total aproximado: **~60 semanas** (~62 con el módulo opcional de Deep Learning).)*

| Módulo | Duración | Práctica sugerida | Entregable |
|---|---|---|---|
| **M1. Introducción** | 1 sem | Leer 3 descripciones de puestos (analista de datos vs. BI) y subrayar diferencias. | Cuadro comparativo de roles. |
| **M2. Fundamentos de datos** | 2 sem | Clasificar 20 conjuntos de datos reales por tipo, estructura, fuente y formato. | Catálogo clasificado. |
| **M3. Negocio para BI** | 2 sem | Elegir una empresa ficticia y definir KPIs por área y nivel (estratégico/táctico/operativo). | Mapa de KPIs + lista de stakeholders. |
| **M4. Recolección y almacenamiento** | 2 sem | Identificar de dónde saldrían los datos para responder una pregunta de negocio. | Plan de recolección. |
| **M5. Calidad y limpieza** | 2 sem | Auditar un dataset sucio con las 6 dimensiones de calidad. | Informe de calidad + reglas de limpieza. |
| **M6. Estadística descriptiva** | 2 sem | Calcular resúmenes a mano en un dataset pequeño. | Hoja de resumen interpretado. |
| **M7. Visualización** | 3 sem | Rehacer 3 gráficos engañosos de forma correcta y accesible. | Galería antes/después. |
| **M8. EDA** | 2 sem | Explorar un dataset con una pregunta de negocio. | Reporte exploratorio con hallazgos. |
| **M9. Inferencial** | 3 sem | Plantear y decidir una hipótesis con p-value e intervalo de confianza. | Informe de prueba de hipótesis. |
| **M10. Excel** | 3 sem | Limpiar un dataset y armar tablas dinámicas + gráficos. | Libro de Excel con informe. |
| **M11. SQL** | 4 sem | Responder 20 preguntas de negocio con consultas, incluyendo ventanas. | Script SQL documentado. |
| **M12. Python / R** | 4 sem | Repetir el análisis de M10 en código (limpieza + gráficos). | Notebook reproducible. |
| **M13. Plataformas BI** | 3 sem | Construir un dashboard con la misma fuente en dos herramientas. | Dos dashboards + comparativa. |
| **M14. Modelado BI** | 2 sem | Convertir un esquema transaccional en estrella. | Diagrama + medidas calculadas. |
| **M15. Arquitecturas y nube** | 2 sem | Diseñar la arquitectura (DW/Lake/Mart) para un caso. | Diagrama justificado. |
| **M16. ETL** | 2 sem | Diseñar un pipeline de extremo a extremo (diagrama + lógica). | Documento de pipeline. |
| **M17. Técnicas BI** | 3 sem | Análisis de cohortes y pronóstico sobre datos de ventas. | Reporte con pronóstico. |
| **M18. Machine Learning** | 3 sem | Entrenar y evaluar un modelo supervisado y uno de clustering. | Notebook con métricas. |
| **M19. Big Data** | 2 sem | Explicar cuándo un problema deja de caber en una sola máquina. | Ensayo/diagrama de decisión. |
| **M20. Deep Learning** *(opc.)* | 2 sem | Entrenar un modelo sencillo de imágenes o texto. | Notebook demostrativo. |
| **M21. Comunicación** | 3 sem | Presentar hallazgos a una audiencia no técnica. | Resumen ejecutivo + presentación. |
| **M22. Gobierno y ética** | 2 sem | Auditar un caso por privacidad y sesgo. | Informe de riesgos y mitigación. |
| **M23. Industrias** | 2 sem | Elegir una industria y definir 5 casos de uso con KPIs. | Ficha sectorial. |
| **M24. Proyecto integrador** | 4 sem | Proyecto completo: pregunta → datos → limpieza → análisis → dashboard → historia. | Proyecto publicado (GitHub/blog). |
| **M25. Desarrollo profesional** | 2 sem | Optimizar CV y simular entrevista. | CV + portafolio listos. |

---

## 5. Notas de fidelidad (qué es verificado y qué es inferido)

1. **Los PDFs son diagramas de una página.** Su texto extraído no conserva la jerarquía, así que la relación padre-hijo de cada tema la **reconstruí por agrupación visual y por lógica**; los temas en sí (nombres) son los de los PDFs.
2. **Un fragmento del PDF Data Analyst quedó ambiguo:** el texto extraído muestra una "R" suelta junto a *Machine Learning* ("R Machine Learning…"). Lo interpreté como referencia a hacer ML con el lenguaje elegido y lo dejé en **18.5**. Si en el diagrama original significa otra cosa, ajusta ese punto.
3. **"Data Storage Solutions"** aparece suelto en el PDF Data Analyst; lo ubiqué en **4.2** por afinidad temática (inferencia mía).
4. **Los subtemas por industria (M23)** vienen agrupados así en el PDF BI; la asignación de cada uno a su industria sigue la agrupación visual, que conviene que confirmes contra la versión interactiva en roadmap.sh.
5. **Las duraciones, prácticas, entregables y el orden pedagógico** (p. ej. situar EDA después de visualización, o la calidad de datos dentro de limpieza en lugar de gobierno) son **decisiones de diseño mías** para lograr una secuencia orgánica; no están en los PDFs.
6. **Quedan fuera por no ser temas**: los textos de portada, enlaces e invitaciones a la versión interactiva de roadmap.sh.
