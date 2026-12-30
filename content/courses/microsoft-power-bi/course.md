---
slug: microsoft-power-bi
referenceFile: temario_learning_microsoft_power_bi.md
title: "Microsoft Power BI: de los datos al insight"
description: "Una ruta de estudio sobre Power BI: interfaz, modelado, visualización, DAX, servicio, publicación y herramientas complementarias."
category: Datos
categorySlug: datos
level: Inicial a avanzado
duration: "≈19.5 semanas, incluido el prefacio"
order: 5
accent: green
icon: data
technologyIcons:
  - name: Power BI
    file: pbi
    extension: png
modules:
  - slug: 00-prefacio
    order: 0
    part: Preparación
    title: Preface
    summary: Reúne las secciones de orientación y convenciones enumeradas en el prefacio.
    duration: 0.5 semana
    topics:
      - Navigating This Book
      - Conventions Used in This Book
      - Using Code Examples
      - O’Reilly Online Learning
      - How to Contact Us
      - Acknowledgments
  - slug: 01-introduccion-a-power-bi
    order: 1
    part: Fundamentos
    title: Introducción a Power BI
    summary: Ubica los componentes de Power BI y conoce los motores que sostienen la plataforma.
    duration: 1 semana
    topics:
      - "1.1 Componentes: Power BI Desktop, Power BI Service y Power Platform"
      - "1.2 Antecedentes: SQL Server, Reporting Services, Excel y Power Pivot"
      - "1.3 VertiPaq como motor de almacenamiento y DAX como motor de fórmulas"
      - "1.4 Diferencias frente a otras herramientas de BI"
  - slug: 02-vistas-de-informe-y-datos
    order: 2
    part: Fundamentos
    title: Vistas de informe y datos
    summary: Explora las vistas, pestañas, paneles y herramientas que componen la interfaz de Power BI Desktop.
    duration: 2 semanas
    topics:
      - "2.1 Vista de informe: Inicio, portapapeles, datos, consultas e inserción"
      - "2.2 Pestaña Insertar: páginas, visuales, elementos y visuales de IA"
      - "2.3 Pestaña Modelado: relaciones, cálculos, seguridad y parámetros What If"
      - "2.4 Pestañas Vista y Ayuda; herramientas externas"
      - "2.5 Paneles de visualizaciones, campos y filtros"
      - "2.6 Vista de datos"
  - slug: 03-importacion-y-modelado-de-datos
    order: 3
    part: Datos y modelado
    title: Importación y modelado de datos
    summary: Recorre la obtención de datos, las transformaciones de Power Query y la vista de modelo.
    duration: 2 semanas
    topics:
      - "3.1 Obtención de datos"
      - "3.2 Cinta de Power Query: Inicio, Transformar y Agregar columna"
      - "3.3 Vista de modelo, relaciones y panel de propiedades"
  - slug: 04-visualizacion-de-datos
    order: 4
    part: Visualización
    title: Visualización de datos
    summary: Compara familias de gráficos y elementos visuales para comunicar patrones y métricas.
    duration: 2 semanas
    topics:
      - "4.1 Propósito de visualizar datos e interactividad visual"
      - "4.2 Gráficos de barras, columnas y sus variantes apiladas o agrupadas"
      - "4.3 Gráficos de líneas, áreas y combinación"
      - "4.4 Embudos, dispersión, sectores, mapas y treemaps"
      - "4.5 Indicadores, tarjetas, tablas, matrices y segmentadores"
  - slug: 05-agregaciones-medidas-y-dax
    order: 5
    part: Análisis con DAX
    title: Agregaciones, medidas y DAX
    summary: Distingue medidas, columnas calculadas y agregaciones, e introduce la sintaxis y los contextos de DAX.
    duration: 2 semanas
    topics:
      - "5.1 Medidas, columnas y tablas calculadas; tipos de funciones"
      - "5.2 Agregaciones: suma, promedio, mínimos, máximos, conteos y dispersión"
      - "5.3 Sintaxis de DAX y medidas implícitas o explícitas"
      - "5.4 `CALCULATE`, contexto de fila y contexto de filtro"
  - slug: 06-de-los-datos-al-informe
    order: 6
    part: Del dato al informe
    title: De los datos al informe
    summary: Integra importaciones, transformaciones, relaciones y visuales en un flujo de trabajo completo.
    duration: 2 semanas
    topics:
      - "6.1 Primera importación y transformaciones en Power Query"
      - "6.2 Consolidación con anexado (append) y combinación (merge)"
      - "6.3 Construcción de relaciones e identificación de columnas"
      - "6.4 Composición de informes con tarjetas, barras, columnas y líneas"
  - slug: 07-informes-avanzados
    order: 7
    part: Análisis avanzado
    title: Temas avanzados de informes
    summary: Revisa visuales con capacidades de IA, análisis What If e integración de R y Python.
    duration: 1 semana
    topics:
      - "7.1 Influenciadores clave, árbol de descomposición, preguntas y narrativa inteligente"
      - "7.2 Configuración e integración DAX de parámetros What If"
      - "7.3 Integración de R y Python en Power Query y visuales"
  - slug: 08-introduccion-a-power-bi-service
    order: 8
    part: Servicio y publicación
    title: Introducción a Power BI Service
    summary: Conoce las áreas principales del servicio y las formas de publicar y compartir informes.
    duration: 2 semanas
    topics:
      - "8.1 Navegación: inicio, exploración, creación, centro de datos y configuración"
      - "8.2 Métricas, aplicaciones, canalizaciones de implementación y aprendizaje"
      - "8.3 Publicación del trabajo y espacios de trabajo"
      - "8.4 Capacidades compartidas, flujos de datos y acceso de usuarios"
      - "8.5 Compartir mediante vínculos, Teams, SharePoint y aplicaciones"
  - slug: 09-licencias-y-despliegue
    order: 9
    part: Servicio y publicación
    title: Licencias y despliegue
    summary: Compara las modalidades de licencia y los temas de administración de espacios de trabajo y aplicaciones.
    duration: 1 semana
    topics:
      - "9.1 Licencias Pro, Premium por usuario y Premium por capacidad"
      - "9.2 Administración de espacios de trabajo, usuarios y roles para RLS"
      - "9.3 Creación de aplicaciones y conjuntos de datos de referencia"
  - slug: 10-herramientas-de-terceros
    order: 10
    part: Herramientas complementarias
    title: Herramientas de terceros
    summary: Presenta utilidades externas para explorar modelos, administrar medidas y trabajar con DAX.
    duration: 2 semanas
    topics:
      - "10.1 Business Ops y recursos para temas, visuales y DAX"
      - "10.2 DAX Studio"
      - "10.3 Tabular Editor: roles, tablas y medidas"
      - "10.4 ALM Toolkit para Power BI"
      - "10.5 Bravo: análisis de modelos, formato DAX, fechas y exportación"
  - slug: 11-expresiones-dax-de-uso-comun
    order: 11
    part: Apéndices de referencia
    title: Expresiones DAX de uso común
    summary: Consulta grupos de funciones de agregación, fechas, inteligencia temporal y filtros.
    duration: 1 semana
    topics:
      - "A.1 Funciones de agregación: `AVERAGE`, `COUNT`, `DISTINCTCOUNT`, `MAX`, `MIN` y `SUM`"
      - "A.2 Funciones de fecha y hora"
      - "A.3 Funciones de inteligencia temporal"
      - "A.4 Funciones de filtro como `ALL`, `ALLEXCEPT` y `CALCULATE`"
      - "A.5 Funciones lógicas y operadores DAX"
  - slug: 12-visuales-personalizados
    order: 12
    part: Apéndices de referencia
    title: Visuales personalizados
    summary: Revisa la incorporación de visuales personalizados y los ejemplos destacados en el apéndice.
    duration: 1 semana
    topics:
      - "B.1 Incorporación de visuales personalizados a Power BI Desktop"
      - "B.2 Ejemplos: tarjetas, segmentadores, mapas, Gantt, radar y nube de palabras"
      - "B.3 Charticulator"
---

Esta ficha organiza el índice de *Learning Microsoft Power BI: Transforming Data into Insights*, de Jeremey Arnold (O’Reilly Media, edición Early Release, 2022). Es un recorrido de módulos de referencia, no sustituye el libro ni sus explicaciones y ejemplos. Verifica los permisos y las atribuciones aplicables antes de publicar material derivado.