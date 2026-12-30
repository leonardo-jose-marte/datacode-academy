---
slug: sql-para-analisis-de-datos
referenceFile: temario_sql_for_data_analysis.md
title: "SQL para análisis de datos"
description: "Una ruta analítica de SQL: preparación de datos, series de tiempo, cohortes, texto, anomalías y experimentos."
category: Datos
categorySlug: datos
level: Inicial a avanzado
duration: "≈18.5 semanas · prefacio y 9 capítulos"
order: 4
accent: green
icon: data
technologyIcons:
  - name: SQL para análisis
    file: sql-da
    extension: png
modules:
  - slug: 00-prefacio
    order: 1
    part: Preparación
    title: Prefacio
    summary: Ubica el alcance del libro y cómo se organiza la ruta de análisis con SQL.
    duration: 0.5 semana
    topics:
      - "Contexto y estructura de la referencia"
  - slug: 01-analisis-con-sql
    order: 2
    part: Fundamentos
    title: Analysis with SQL
    summary: Presenta el análisis de datos, SQL y los tipos de infraestructura de datos.
    duration: 1 semana
    topics:
      - "Qué es el análisis de datos y por qué SQL"
      - "SQL en el flujo de trabajo analítico y comparación con R o Python"
      - "Bases row-store, column-store y otras infraestructuras"
  - slug: 02-preparacion-de-datos
    order: 3
    part: Preparación de datos
    title: Preparing Data for Analysis
    summary: Perfilado, limpieza y transformación de datos para análisis posteriores.
    duration: 2 semanas
    topics:
      - "Tipos, distribuciones y calidad de datos"
      - "Duplicados, valores ausentes y transformaciones con `CASE`"
      - "Cambios de forma, pivot y unpivot"
  - slug: 03-analisis-de-series-temporales
    order: 4
    part: Análisis aplicado
    title: Time Series Analysis
    summary: Analiza tendencias, ventanas móviles, estacionalidad y datos temporales.
    duration: 3 semanas
    topics:
      - "Fechas, horas, zonas horarias y conversiones"
      - "Tendencias, proporciones y cambios a lo largo del tiempo"
      - "Ventanas móviles, acumulados y estacionalidad"
  - slug: 04-analisis-de-cohortes
    order: 5
    part: Análisis aplicado
    title: Cohort Analysis
    summary: Utiliza cohortes para comparar grupos y sus trayectorias en el tiempo.
    duration: 3 semanas
    topics:
      - "Marco de análisis por cohortes"
      - "Conjuntos de datos y construcción de cohortes"
      - "Comparación y métricas de cohortes"
  - slug: 05-analisis-de-texto
    order: 6
    part: Análisis aplicado
    title: Text Analysis
    summary: Recorre el análisis de texto con SQL y las técnicas incluidas en la referencia.
    duration: 3 semanas
    topics:
      - "Alcance del análisis de texto con SQL"
      - "Preparación y transformación de texto"
      - "Análisis de texto y conjuntos de datos del capítulo"
  - slug: 06-deteccion-de-anomalias
    order: 7
    part: Análisis aplicado
    title: Anomaly Detection
    summary: Presenta las capacidades y límites de SQL para detectar anomalías.
    duration: 2 semanas
    topics:
      - "Fortalezas y límites de SQL en detección de anomalías"
      - "Preparación del conjunto de datos"
      - "Análisis e identificación de anomalías"
  - slug: 07-analisis-de-experimentos
    order: 8
    part: Análisis aplicado
    title: Experiment Analysis
    summary: Examina el análisis de experimentos y sus límites y fortalezas al usar SQL.
    duration: 1 semana
    topics:
      - "Alcance del análisis de experimentos con SQL"
      - "Conjunto de datos del capítulo"
      - "Comparación e interpretación de experimentos"
  - slug: 08-conjuntos-complejos-de-datos
    order: 9
    part: Análisis aplicado
    title: Creating Complex Data Sets for Analysis
    summary: Diseña conjuntos complejos con SQL para responder preguntas analíticas.
    duration: 2 semanas
    topics:
      - "Cuándo construir conjuntos complejos con SQL"
      - "Ventajas y estrategias de preparación"
      - "Composición de datos para el análisis"
  - slug: 09-conclusion
    order: 10
    part: Cierre y consulta
    title: Conclusion
    summary: Recopila análisis de embudos, abandono y otras definiciones de salida cubiertas al cierre.
    duration: 1 semana
    topics:
      - "Análisis de embudos"
      - "Churn, lapse y otras definiciones de salida"
      - "Cierre del recorrido analítico"
---

El índice sigue el prefacio y los nueve capítulos de *SQL for Data Analysis*, de Cathy Tanimura (O’Reilly Media, 2021). La referencia conserva los títulos de secciones en inglés; este curso presenta sus capítulos como módulos de consulta, no reproduce el libro. Confirma los permisos y la atribución antes de publicar material derivado.