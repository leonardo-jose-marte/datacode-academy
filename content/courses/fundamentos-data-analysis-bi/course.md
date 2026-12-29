---
slug: fundamentos-data-analysis-bi
referenceFile: roadmap_definitivo_data_analysis_y_bi.md
title: "Fundamentos de Data Analysis y Business Intelligence"
description: "Una ruta secuencial de análisis de datos y BI: primero criterio, después herramientas y aplicación práctica."
category: Datos
categorySlug: datos
level: Inicial a avanzado
duration: "~60 semanas · ~62 con Deep Learning opcional"
order: 4
accent: green
icon: data
technologyIcons:
  - name: Analítica de datos y BI
    file: data-analysis-bi
    extension: svg
modules:
  - slug: 01-introduccion-analitica-bi
    order: 1
    part: Fundamentos conceptuales
    title: Introducción a la analítica y al BI
    summary: Distingue la analítica de datos y el BI, sus tipos de análisis y el trabajo del analista.
    duration: 1 semana
    topics:
      - "1.1 ¿Qué es la analítica de datos?"
      - "1.2 ¿Qué es Business Intelligence (BI) y por qué importa?"
      - "1.3 Tipos de análisis: descriptivo, diagnóstico, predictivo y prescriptivo"
      - "1.4 Flujo analítico: recolección, limpieza, exploración, visualización, estadística y Machine Learning"
      - "1.5 Responsabilidades, perfiles relacionados y habilidades del analista de BI"
      - "1.6 Cómo recorrer la ruta: fundamentos primero, herramientas después"
    practice: Lee tres descripciones de puestos de analista de datos y BI y compara sus responsabilidades.
    deliverable: Cuadro comparativo de roles.
  - slug: 02-fundamentos-datos
    order: 2
    part: Fundamentos conceptuales
    title: Fundamentos de los datos
    summary: Reconoce tipos, variables, fuentes y formatos de datos usados en el trabajo analítico.
    duration: 2 semanas
    topics:
      - "2.1 Qué son los datos"
      - "2.2 Datos analógicos y digitales; estructurados, semiestructurados y no estructurados"
      - "2.3 Variables categóricas y numéricas; discretas y continuas"
      - "2.4 Fuentes: bases de datos, web, aplicaciones móviles, nube, APIs e IoT"
      - "2.5 Formatos: CSV, JSON, XML, Excel y otros"
    practice: Clasifica veinte conjuntos de datos reales por tipo, estructura, fuente y formato.
    deliverable: Catálogo de datos clasificados.
  - slug: 03-fundamentos-negocio-bi
    order: 3
    part: Fundamentos conceptuales
    title: Fundamentos de negocio para BI
    summary: Relaciona áreas de negocio, niveles operativos, métricas e interesados con preguntas analíticas.
    duration: 2 semanas
    topics:
      - "3.1 Funciones clave: finanzas, marketing, operaciones y recursos humanos"
      - "3.2 BI estratégico, táctico y operativo"
      - "3.3 Métricas e indicadores clave de rendimiento (KPIs)"
      - "3.4 Identificación de stakeholders"
    practice: Elige una empresa ficticia y define KPIs por área y nivel de BI.
    deliverable: Mapa de KPIs y lista de stakeholders.
  - slug: 04-recoleccion-almacenamiento-datos
    order: 4
    part: Fundamentos conceptuales
    title: Recolección y almacenamiento de datos
    summary: Identifica cómo obtener y almacenar datos, desde bases de datos hasta archivos y APIs.
    duration: 2 semanas
    topics:
      - "4.1 Panorama de la recolección de datos"
      - "4.2 Soluciones de almacenamiento: bases de datos como fuente y almacén, y archivos planos CSV"
      - "4.3 Obtención de datos desde APIs"
      - "4.4 Web scraping como concepto; la sintaxis se estudia en el módulo de Python y R"
    practice: Identifica de dónde obtendrías los datos necesarios para responder una pregunta de negocio.
    deliverable: Plan de recolección de datos.
  - slug: 05-calidad-limpieza-transformacion
    order: 5
    part: Fundamentos conceptuales
    title: Calidad, limpieza y transformación de datos
    summary: Evalúa la calidad de un conjunto de datos y reconoce problemas comunes y herramientas de limpieza.
    duration: 2 semanas
    topics:
      - "5.1 Dimensiones de calidad: relevancia, oportunidad, accesibilidad, interpretabilidad, exactitud y coherencia"
      - "5.2 Manejo de valores faltantes"
      - "5.3 Detección de duplicados"
      - "5.4 Valores atípicos (outliers)"
      - "5.5 Técnicas de transformación y estandarización"
      - "5.6 Herramientas: Excel, Pandas, dplyr y SQL; la práctica aparece en los módulos 10–12"
    practice: Audita un conjunto de datos con las seis dimensiones de calidad y define reglas de limpieza.
    deliverable: Informe de calidad y reglas de limpieza.
  - slug: 06-estadistica-descriptiva
    order: 6
    part: Fundamentos conceptuales
    title: Estadística descriptiva
    summary: Resume y describe conjuntos de datos con medidas de tendencia central, dispersión y distribución.
    duration: 2 semanas
    topics:
      - "6.1 Tendencia central: media, mediana y moda"
      - "6.2 Dispersión: rango, varianza, desviación estándar e IQR"
      - "6.3 Distribución: forma, asimetría y curtosis"
      - "6.4 Generación de estadísticas resumen"
    practice: Calcula resúmenes estadísticos a mano para un conjunto de datos pequeño.
    deliverable: Hoja de resumen con interpretación.
  - slug: 07-fundamentos-visualizacion-datos
    order: 7
    part: Fundamentos conceptuales
    title: Fundamentos de visualización de datos
    summary: Elige y diseña visualizaciones comprensibles, accesibles y adaptables a dispositivos móviles.
    duration: 3 semanas
    topics:
      - "7.1 Principios de visualización, categorías de gráficos, diseño y teoría del color"
      - "7.2 Barras, líneas, dispersión, histogramas, mapas de calor, gráficos apilados, embudos, circulares y mapas geográficos"
      - "7.3 Visualización de distribuciones"
      - "7.4 Buenas prácticas: evitar gráficos engañosos, accesibilidad y adaptación a móviles"
    practice: Rehaz tres gráficos engañosos y preséntalos de forma correcta y accesible.
    deliverable: Galería de visualizaciones antes y después.
  - slug: 08-analisis-exploratorio-datos
    order: 8
    part: Fundamentos conceptuales
    title: Análisis Exploratorio de Datos (EDA)
    summary: Integra limpieza, estadística descriptiva y visualización para explorar preguntas de negocio.
    duration: 2 semanas
    topics:
      - "8.1 Concepto y objetivos del EDA"
      - "8.2 Integración: limpiar (M5), resumir (M6) y visualizar (M7)"
      - "8.3 Exploración dirigida a preguntas de negocio (M3)"
    practice: Explora un conjunto de datos a partir de una pregunta de negocio.
    deliverable: Reporte exploratorio con hallazgos.
  - slug: 09-estadistica-inferencial
    order: 9
    part: Fundamentos conceptuales
    title: Estadística inferencial
    summary: Analiza relaciones, hipótesis e intervalos para fundamentar decisiones con datos.
    duration: 3 semanas
    topics:
      - "9.1 Población y muestra"
      - "9.2 Intervalos de confianza"
      - "9.3 Correlación y causalidad"
      - "9.4 Pruebas de hipótesis, p-value y tipos de error"
      - "9.5 Regresión lineal y otros tipos de regresión"
      - "9.6 Análisis de relaciones y toma de decisiones basada en datos"
    practice: Plantea una hipótesis y decide cómo interpretarla con p-value e intervalo de confianza.
    deliverable: Informe de prueba de hipótesis.
  - slug: 10-excel-analisis-reportes
    order: 10
    part: Puente a herramientas
    title: Hoja de cálculo (Excel) para análisis y reportes
    summary: Aplica funciones, gráficos y tablas dinámicas para analizar, limpiar y reportar datos.
    duration: 3 semanas
    topics:
      - "10.1 Excel como herramienta de análisis y reporte"
      - "10.2 Funciones: IF, DATEDIF, VLOOKUP/HLOOKUP, REPLACE/SUBSTITUTE, UPPER/LOWER/PROPER, CONCAT, TRIM, SUM, AVERAGE, COUNT, MIN y MAX"
      - "10.3 Gráficos en Excel"
      - "10.4 Tablas dinámicas (Pivot Tables)"
      - "10.5 Limpieza y transformación en Excel"
    practice: Limpia un conjunto de datos y crea tablas dinámicas y gráficos.
    deliverable: Libro de Excel con informe.
  - slug: 11-sql-analisis
    order: 11
    part: Puente a herramientas
    title: SQL para análisis
    summary: Consulta, prepara y optimiza datos en SQL para responder preguntas de negocio.
    duration: 4 semanas
    topics:
      - "11.1 Fundamentos de SQL"
      - "11.2 Bases de datos populares: PostgreSQL, MySQL, Oracle y SQLite"
      - "11.3 Consultas básicas"
      - "11.4 Consultas avanzadas"
      - "11.5 Funciones de ventana (Window Functions)"
      - "11.6 Limpieza de datos con SQL"
      - "11.7 Rendimiento (Performance)"
      - "11.8 Profundización recomendada: ruta específica de SQL y bases de datos"
    practice: Responde veinte preguntas de negocio con consultas SQL, incluidas funciones de ventana.
    deliverable: Script SQL documentado.
  - slug: 12-python-r-analisis
    order: 12
    part: Puente a herramientas
    title: Python y R para análisis
    summary: Usa lenguajes y bibliotecas de datos para recolectar, transformar, visualizar y resumir información.
    duration: 4 semanas
    topics:
      - "12.1 Elección de un lenguaje: Python o R"
      - "12.2 Bibliotecas de manipulación: Pandas y dplyr"
      - "12.3 Bibliotecas de visualización: Matplotlib, Seaborn y ggplot2"
      - "12.4 Limpieza y transformación con Pandas o dplyr"
      - "12.5 Recolección desde CSV, bases de datos, APIs y web scraping"
      - "12.6 Generación de estadísticas con código"
    practice: "Repite en código el análisis del módulo 10: limpieza y gráficos."
    deliverable: Notebook reproducible.
  - slug: 13-plataformas-bi-dashboards
    order: 13
    part: Puente a herramientas
    title: Plataformas de BI y diseño de dashboards
    summary: Compara plataformas de BI y diseña dashboards alineados con sus usuarios y objetivos.
    duration: 3 semanas
    topics:
      - "13.1 Plataformas: Power BI, Tableau, Qlik y Looker"
      - "13.2 Diseño de dashboards con principios de diseño, color, accesibilidad y adaptación móvil"
      - "13.3 Elección de herramienta según el caso"
    practice: Construye un dashboard con la misma fuente de datos en dos herramientas.
    deliverable: Dos dashboards y una comparativa.
  - slug: 14-modelado-datos-bi
    order: 14
    part: Arquitectura y modelado para BI
    title: Modelado de datos para BI
    summary: Organiza modelos analíticos con tablas de hechos, dimensiones y esquemas comunes.
    duration: 2 semanas
    topics:
      - "14.1 Tablas de hechos y tablas de dimensiones"
      - "14.2 Esquema en estrella (Star) y copo de nieve (Snowflake)"
      - "14.3 Normalización y desnormalización"
      - "14.4 Campos calculados y medidas"
    practice: Convierte un esquema transaccional en un modelo en estrella.
    deliverable: Diagrama y medidas calculadas.
  - slug: 15-arquitecturas-datos-nube
    order: 15
    part: Arquitectura y modelado para BI
    title: Arquitecturas de datos y nube
    summary: Compara arquitecturas analíticas, servicios en la nube y su relación con el ecosistema de BI.
    duration: 2 semanas
    topics:
      - "15.1 Data Warehouse, Data Lake y Data Mart"
      - "15.2 Fundamentos de computación en la nube"
      - "15.3 Proveedores: AWS, GCP y Azure"
      - "15.4 Data warehouses en la nube"
      - "15.5 Ecosistema de BI en la nube"
    practice: Diseña y justifica una arquitectura de datos para un caso.
    deliverable: Diagrama de arquitectura justificado.
  - slug: 16-etl-pipelines-datos
    order: 16
    part: Arquitectura y modelado para BI
    title: ETL y pipelines de datos
    summary: Entiende ETL, herramientas de orquestación y diseño de pipelines de datos.
    duration: 2 semanas
    topics:
      - "16.1 Fundamentos de ETL"
      - "16.2 Herramientas: Airflow y dbt"
      - "16.3 Diseño de pipelines de datos"
    practice: Diseña un pipeline de extremo a extremo con diagrama y lógica.
    deliverable: Documento del pipeline.
  - slug: 17-tecnicas-bi-analisis-temporal
    order: 17
    part: Técnicas analíticas avanzadas
    title: Técnicas de BI y análisis temporal
    summary: Aplica experimentación, cohortes, series de tiempo y pronósticos al análisis de BI.
    duration: 3 semanas
    topics:
      - "17.1 Pruebas A/B (A/B Testing)"
      - "17.2 Análisis de cohortes"
      - "17.3 Series de tiempo, tendencias y estacionalidad"
      - "17.4 Pronósticos (Forecasting)"
    practice: Analiza cohortes y genera un pronóstico con datos de ventas.
    deliverable: Reporte con pronóstico.
  - slug: 18-machine-learning
    order: 18
    part: Técnicas analíticas avanzadas
    title: Machine Learning
    summary: Conoce tipos de aprendizaje, algoritmos comunes y evaluación de modelos.
    duration: 3 semanas
    topics:
      - "18.1 Introducción al Machine Learning básico"
      - "18.2 Aprendizaje supervisado, no supervisado y por refuerzo"
      - "18.3 Árboles de decisión, Naive Bayes, K-Means, KNN y regresión logística"
      - "18.4 Técnicas de evaluación de modelos"
      - "18.5 Machine Learning con Python o R"
    practice: Entrena y evalúa un modelo supervisado y otro de clustering.
    deliverable: Notebook con métricas.
  - slug: 19-big-data
    order: 19
    part: Técnicas analíticas avanzadas
    title: Big Data
    summary: Explora procesamiento paralelo, frameworks y técnicas asociadas con Big Data.
    duration: 2 semanas
    topics:
      - "19.1 Conceptos de Big Data"
      - "19.2 Procesamiento paralelo"
      - "19.3 Hadoop y Spark"
      - "19.4 MPI y MapReduce"
    practice: Explica cuándo un problema deja de caber en una sola máquina.
    deliverable: Ensayo o diagrama de decisión.
  - slug: 20-deep-learning
    order: 20
    part: Técnicas analíticas avanzadas
    title: Deep Learning
    summary: Revisa redes neuronales, frameworks y una práctica de entrenamiento de modelos.
    duration: 2 semanas · Opcional
    optional: true
    topics:
      - "20.1 Fundamentos de Deep Learning"
      - "20.2 Redes neuronales: CNN y RNN"
      - "20.3 Frameworks: TensorFlow y PyTorch"
      - "20.4 Prácticas: reconocimiento de imágenes y procesamiento de lenguaje natural (NLP)"
    practice: Entrena un modelo sencillo de imágenes o texto.
    deliverable: Notebook demostrativo.
  - slug: 21-comunicacion-habilidades-profesionales
    order: 21
    part: Aplicación, comunicación y responsabilidad
    title: Comunicación y habilidades profesionales
    summary: Comunica hallazgos y aplica habilidades de negocio, pensamiento crítico y gestión.
    duration: 3 semanas
    topics:
      - "21.1 Storytelling, presentaciones, resúmenes ejecutivos, stakeholders y gestión del cambio"
      - "21.2 Pensamiento crítico, visión de negocio y gestión de proyectos"
    practice: Presenta tus hallazgos a una audiencia no técnica.
    deliverable: Resumen ejecutivo y presentación.
  - slug: 22-gobierno-datos-etica
    order: 22
    part: Aplicación, comunicación y responsabilidad
    title: Gobierno de datos y ética
    summary: Considera linaje, privacidad, uso ético y sesgos en el manejo de datos.
    duration: 2 semanas
    topics:
      - "22.1 Linaje de datos (Data Lineage)"
      - "22.2 Privacidad y regulaciones GDPR y CCPA"
      - "22.3 Uso ético de los datos"
      - "22.4 Sesgo algorítmico y estrategias de mitigación"
    practice: Audita un caso desde la perspectiva de privacidad y sesgo.
    deliverable: Informe de riesgos y mitigación.
  - slug: 23-aplicaciones-por-industria
    order: 23
    part: Aplicación, comunicación y responsabilidad
    title: Aplicaciones por industria
    summary: Identifica casos analíticos en finanzas, comercio, salud y manufactura.
    duration: 2 semanas
    topics:
      - "23.1 Finanzas: riesgo, CLV, cumplimiento, fraude y desempeño financiero"
      - "23.2 Retail y e-commerce: ventas, campañas, inventario y cadena de suministro"
      - "23.3 Salud: pacientes, cumplimiento, eficiencia hospitalaria y salud pública"
      - "23.4 Manufactura: producción, mantenimiento predictivo, calidad y cadena de suministro"
    practice: Elige una industria y define cinco casos de uso con KPIs.
    deliverable: Ficha sectorial.
  - slug: 24-proyecto-integrador-portafolio
    order: 24
    part: Integración y carrera
    title: Proyecto integrador y portafolio
    summary: Integra el flujo analítico en un proyecto de principio a fin y prepara un portafolio.
    duration: 4 semanas
    topics:
      - "24.1 Proyecto de analítica de principio a fin"
      - "24.2 Portafolio: dashboard y ejemplos de pronóstico de ventas y segmentación de clientes"
      - "24.3 Competencias de datos y Kaggle"
      - "24.4 Proyectos de código abierto"
    practice: "Desarrolla un proyecto completo: pregunta, datos, limpieza, análisis, dashboard e historia."
    deliverable: Proyecto publicado en GitHub o blog.
  - slug: 25-desarrollo-profesional-certificaciones
    order: 25
    part: Integración y carrera
    title: Desarrollo profesional y certificaciones
    summary: Planifica el aprendizaje continuo, la comunidad profesional y la preparación laboral.
    duration: 2 semanas
    topics:
      - "25.1 Cursos, certificaciones y aprendizaje continuo"
      - "25.2 Comunidades de BI, conferencias, webinars, networking y mentoría"
      - "25.3 CV, entrevistas, presentación del portafolio y negociación salarial"
      - "25.4 Rutas relacionadas: SQL, Python, Ciencia de Datos / IA y Prompt Engineering"
    practice: Optimiza tu CV y simula una entrevista.
    deliverable: CV y portafolio listos.
---

Esta ruta única y secuencial fusiona los roadmaps de BI Analyst y Data Analyst: primero desarrolla criterio para recolectar, limpiar, describir, visualizar e interpretar datos, y después conecta esos fundamentos con herramientas como Excel, SQL, Python, R y plataformas de BI.

El documento original estima unas 60 semanas (aproximadamente 62 si se incluye el módulo opcional de Deep Learning), a un ritmo supuesto de 5–8 horas por semana. Las duraciones, prácticas, entregables y el orden pedagógico se presentan como propuestas para adaptar a cada grupo.