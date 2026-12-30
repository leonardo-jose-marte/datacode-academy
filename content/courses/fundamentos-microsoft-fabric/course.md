---
slug: fundamentos-microsoft-fabric
referenceFile: temario_fundamentos_microsoft_fabric.md
title: "Fundamentos de Microsoft Fabric"
description: "Una ruta de fundamentos a producción para analítica de extremo a extremo con OneLake, ingeniería de datos, Power BI y gobierno en Fabric."
category: Ingeniería de datos y cloud
categorySlug: ingenieria-datos-cloud
level: Intermedio a avanzado
duration: "≈18 semanas · 5–8 h/semana"
order: 7
accent: green
icon: data
technologyIcons:
  - name: Microsoft Fabric
    file: fabric
    extension: png
parts:
  - title: "Parte I · La base de Fabric"
    duration: 2 semanas
    practice: Crear un workspace con un lakehouse y un warehouse, y conectar un reporte de Power BI.
  - title: "Parte II · Funciones: ingeniería de datos"
    duration: 4 semanas
    practice: Construir un pipeline que mueva datos y los transforme en capas medallion (bronze, silver, gold).
  - title: "Parte II · Funciones: ciencia de datos y tiempo real"
    duration: 3 semanas
    practice: Entrenar un modelo con seguimiento de experimentos y montar un flujo sencillo de eventos con una alerta.
  - title: "Parte II · Funciones: consumo y servicios"
    duration: 5 semanas
    practice: Crear un modelo semántico en Direct Lake y probar Copilot y Data Agent sobre él.
  - title: "Parte III · Fabric en producción"
    duration: 4 semanas
    practice: "Escribir una guía de decisión propia para un caso: qué motor, qué modo de ingesta y qué seguridad."
modules:
  - slug: 00-material-preliminar
    order: 0
    part: Material preliminar
    title: Material preliminar
    summary: Incluye el prólogo y el prefacio enumerados en la referencia.
    topics:
      - "Prólogo: la visión de Fabric en tres pilares (plataforma de datos de extremo a extremo, arquitectura abierta basada en data lake, y análisis con IA para todo usuario de negocio)"
      - "Prefacio: propósito del libro, a quién va dirigido, cómo está organizado en tres partes y convenciones tipográficas"
  - slug: 01-que-es-microsoft-fabric
    order: 1
    part: "Parte I · La base de Fabric"
    title: "¿Qué es Microsoft Fabric?"
    summary: "Presenta el panorama de Microsoft Fabric, sus cargas de trabajo, Copilots y modelo de precios."
    topics:
      - "1.1 El porqué y el qué de Microsoft Fabric"
      - "1.2 El panorama general"
      - "1.2.1 Workspaces y dominios"
      - "1.2.2 OneLake"
      - "1.2.3 Data Factory"
      - "1.2.4 Data Engineering"
      - "1.2.5 Data Warehouse"
      - "1.2.6 Data Science"
      - "1.2.7 Real-Time Intelligence"
      - "1.2.8 Power BI"
      - "1.2.9 Databases"
      - "1.3 Soluciones por industria"
      - "1.4 Copilots"
      - "1.5 El modelo de precios de Fabric"
      - "1.6 Resumen"
  - slug: 02-primeros-pasos-fabric
    order: 2
    part: "Parte I · La base de Fabric"
    title: "Primeros pasos con Microsoft Fabric"
    summary: "Recorre la habilitación inicial y la creación de un workspace, lakehouse, warehouse y visualización en Power BI."
    topics:
      - "2.1 Crear una cuenta de Azure"
      - "2.2 Habilitar Fabric"
      - "2.3 Primeros pasos con Fabric"
      - "2.4 Crear un workspace"
      - "2.5 Construir un lakehouse"
      - "2.6 Construir un warehouse"
      - "2.7 Visualizar datos de Fabric en Power BI"
      - "2.8 Resumen"
  - slug: 03-onelake
    order: 3
    part: "Parte I · La base de Fabric"
    title: "Todos los caminos llevan a OneLake"
    summary: "Explica los fundamentos, la organización, la ingesta y el acceso a datos en OneLake."
    topics:
      - "3.1 Panorama de los data lakes"
      - "3.1.1 Evolución de las soluciones de almacenamiento de datos"
      - "3.1.2 La importancia de los data lakes"
      - "3.2 Introducción a OneLake"
      - "3.2.1 Separación de cómputo y almacenamiento"
      - "3.2.2 File Explorer"
      - "3.2.3 Qué hace único a OneLake"
      - "3.3 El fundamento de OneLake"
      - "3.3.1 Formatos Delta e Iceberg"
      - "3.3.2 Interoperabilidad"
      - "3.3.3 Escalabilidad y rendimiento"
      - "3.3.4 Datos almacenados en OneLake"
      - "3.4 Organizar los datos en OneLake"
      - "3.4.1 Dominios"
      - "3.4.2 Workspaces"
      - "3.4.3 Diferencias clave entre dominios y workspaces"
      - "3.5 Ingestar datos hacia OneLake e integrarlos con él"
      - "3.5.1 Métodos de ingesta de datos"
      - "3.5.2 Mecanismos de integración"
      - "3.6 OneLake Catalog"
      - "3.7 OneLake Explorer"
      - "3.8 Resumen"
  - slug: 04-data-factory
    order: 4
    part: "Parte II · Funciones: ingeniería de datos"
    title: "Data Factory"
    summary: "Revisa pipelines de datos, movimiento y transformación, orquestación, programaciones y Apache Airflow."
    topics:
      - "4.1 Pipelines"
      - "4.2 Guía paso a paso de un pipeline de datos"
      - "4.2.1 Mover y transformar datos"
      - "4.2.2 Comparar las funciones de movimiento de datos"
      - "4.2.3 Ampliar la orquestación de datos"
      - "4.2.4 Programaciones y triggers"
      - "4.3 Apache Airflow"
      - "4.4 Resumen"
  - slug: 05-data-engineering
    order: 5
    part: "Parte II · Funciones: ingeniería de datos"
    title: "Data Engineering"
    summary: "Aborda lakehouses, arquitectura medallion, Spark y la construcción de un pipeline ETL en un notebook."
    topics:
      - "5.1 Fundamentos de un lakehouse"
      - "5.2 Lakehouses vs. data lakes"
      - "5.3 La arquitectura medallion"
      - "5.4 Lakehouses en Microsoft Fabric"
      - "5.4.1 Esquemas del lakehouse"
      - "5.4.2 Integrar datos en un lakehouse"
      - "5.4.3 Consultar y trabajar con los datos del lakehouse"
      - "5.4.4 Aprovechar Spark para la ingeniería de datos"
      - "5.5 Ejemplo paso a paso: construir un pipeline ETL en un notebook"
      - "5.6 Resumen"
  - slug: 06-data-warehousing
    order: 6
    part: "Parte II · Funciones: ingeniería de datos"
    title: "Data Warehousing"
    summary: "Compara warehouses y lakehouses y presenta la integración, consulta y elementos del warehouse de Fabric."
    topics:
      - "6.1 Fundamentos del data warehousing"
      - "6.2 Warehouses vs. lakehouses"
      - "6.3 Warehouses en Microsoft Fabric"
      - "6.3.1 Integrar datos en un warehouse"
      - "6.3.2 Consultar un warehouse"
      - "6.3.3 Elementos de un data warehouse de Fabric"
      - "6.3.4 Data warehouses de Fabric vs. motores SQL tradicionales"
      - "6.3.5 Limitaciones de T-SQL"
      - "6.4 Resumen"
  - slug: 07-data-science-fabric
    order: 7
    part: "Parte II · Funciones: ciencia de datos y tiempo real"
    title: "Data Science en Microsoft Fabric"
    summary: "Recorre MLflow, SynapseML, AutoML y Semantic Link para trabajar con modelos semánticos."
    topics:
      - "7.1 MLflow"
      - "7.1.1 Seguimiento de experimentos para pronóstico de ventas"
      - "7.1.2 Desplegar modelos como REST APIs para apoyar a equipos no técnicos"
      - "7.1.3 Gestionar versiones de modelos"
      - "7.2 SynapseML"
      - "7.3 AutoML"
      - "7.4 Semantic Link"
      - "7.4.1 Visualizar dependencias en el modelo semántico"
      - "7.4.2 Optimizar modelos semánticos con las reglas de Best Practice Analyzer"
      - "7.4.3 Traducir modelos semánticos"
      - "7.4.4 Migrar modelos semánticos existentes a Direct Lake"
      - "7.4.5 Enriquecer la capa gold"
      - "7.5 Resumen"
  - slug: 08-real-time-intelligence
    order: 8
    part: "Parte II · Funciones: ciencia de datos y tiempo real"
    title: "Real-Time Intelligence"
    summary: "Introduce streams, Real-Time Hub, Eventstreams, Eventhouse, consultas, visualización y Activator."
    topics:
      - "8.1 Qué es el procesamiento de streams"
      - "8.2 Real-Time Hub"
      - "8.3 Eventstreams"
      - "8.4 Eventhouse y base de datos KQL"
      - "8.4.1 Eventhouse"
      - "8.4.2 Base de datos KQL"
      - "8.5 Consultar y visualizar datos en Real-Time Intelligence"
      - "8.5.1 KQL Queryset"
      - "8.5.2 Dashboards en tiempo real"
      - "8.5.3 Visualizar datos con Power BI"
      - "8.6 Activator"
      - "8.6.1 Conceptos centrales de Activator"
      - "8.6.2 Entender el ítem Activator"
      - "8.6.3 Trabajar con datos de Power BI"
      - "8.6.4 Trabajar con datos de Real-Time Hub"
      - "8.7 Más allá de los escenarios básicos"
      - "8.7.1 Disparar ítems de Fabric"
      - "8.7.2 Crear acciones personalizadas para activar flujos de Power Automate"
      - "8.8 Resumen"
  - slug: 09-power-bi
    order: 9
    part: "Parte II · Funciones: consumo y servicios"
    title: "Power BI"
    summary: "Compara modos de Power BI y profundiza en Direct Lake, modelos semánticos, guardrails y limitaciones."
    topics:
      - "9.1 Cargas de trabajo de Power BI antes de Fabric"
      - "9.1.1 Modo Import: rendimiento ultrarrápido"
      - "9.1.2 Modo DirectQuery: reportes en tiempo real"
      - "9.2 Cargas de trabajo de Power BI en Microsoft Fabric"
      - "9.2.1 Entender el modo Direct Lake"
      - "9.2.2 Prerrequisitos"
      - "9.2.3 Dos «sabores» de Direct Lake"
      - "9.2.4 Modelo semántico predeterminado vs. personalizado"
      - "9.2.5 Sincronizar el modelo semántico con OneLake"
      - "9.3 Conceptos clave de Direct Lake"
      - "9.3.1 Cómo funciona Direct Lake"
      - "9.3.2 Refresco del modelo semántico Direct Lake (framing)"
      - "9.3.3 Transcodificación (cargar columnas en memoria)"
      - "9.3.4 Temperatura"
      - "9.4 Guardrails (límites de protección) de Direct Lake"
      - "9.5 Controlar DirectLakeBehavior en modelos semánticos Direct Lake sobre SQL"
      - "9.6 Limitaciones de Direct Lake"
      - "9.7 Resumen"
  - slug: 10-sql-databases
    order: 10
    part: "Parte II · Funciones: consumo y servicios"
    title: "SQL Databases"
    summary: "Presenta bases de datos SQL en Fabric, su integración con OneLake, gobierno y guía de administración."
    topics:
      - "10.1 Por qué bases de datos SQL en Fabric"
      - "10.2 El papel de la IA"
      - "10.3 Eficiencia operativa"
      - "10.4 Características clave de las bases de datos SQL"
      - "10.4.1 Simplicidad y operación autónoma"
      - "10.4.2 Integración y optimización con IA"
      - "10.4.3 Gobierno y seguridad integrados"
      - "10.4.4 Integración con DevOps"
      - "10.5 Almacenamiento unificado con OneLake"
      - "10.5.1 Interfaz GraphQL"
      - "10.5.2 Ingesta y consulta de datos"
      - "10.6 Guía paso a paso para construir y administrar bases de datos SQL"
      - "10.7 Resumen"
  - slug: 11-mirroring
    order: 11
    part: "Parte II · Funciones: consumo y servicios"
    title: "Mirroring"
    summary: "Explica Mirroring, sus requisitos y una guía de replicación desde Azure SQL DB."
    topics:
      - "11.1 Qué es Mirroring"
      - "11.2 Requisitos de Mirroring"
      - "11.2.1 Habilitar Mirroring en tu tenant"
      - "11.2.2 Redes"
      - "11.2.3 Limitaciones de los datos de origen"
      - "11.3 Guía paso a paso para replicar desde Azure SQL DB"
      - "11.3.1 Identidad administrada asignada por el sistema (SAMI)"
      - "11.3.2 Conceder acceso a Fabric mediante un principal de base de datos"
      - "11.3.3 Crear una base de datos Azure SQL replicada (mirrored)"
      - "11.4 Fabric Link no es lo mismo"
      - "11.5 Resumen"
  - slug: 12-fabric-graphql
    order: 12
    part: "Parte II · Funciones: consumo y servicios"
    title: "Microsoft Fabric API para GraphQL"
    summary: "Describe operaciones GraphQL en Fabric, consultas, relaciones, mutaciones y variables."
    topics:
      - "12.1 Operaciones centrales de GraphQL"
      - "12.2 Trabajar con GraphQL en Fabric"
      - "12.2.1 Consultar datos con API for GraphQL"
      - "12.2.2 Crear relaciones"
      - "12.2.3 Hacer cambios mediante mutaciones"
      - "12.3 Ir más allá con variables"
      - "12.4 Resumen"
  - slug: 13-ia-copilots
    order: 13
    part: "Parte II · Funciones: consumo y servicios"
    title: "IA y Copilots"
    summary: "Revisa Copilot y Data Agent en las distintas cargas de trabajo y servicios de inteligencia artificial de Fabric."
    topics:
      - "13.1 Qué es Copilot"
      - "13.2 Habilitar Copilot en Microsoft Fabric"
      - "13.3 Copilot para Data Factory"
      - "13.4 Copilot para Data Engineering y Data Science"
      - "13.5 Copilot para Data Warehouse"
      - "13.6 Copilot para Power BI"
      - "13.6.1 Preparar el modelo semántico para Copilot"
      - "13.6.2 Crear reportes en el servicio de Power BI o en Power BI Desktop"
      - "13.6.3 Resumir el contenido de un reporte en el panel de Copilot"
      - "13.6.4 Escribir DAX con Copilot"
      - "13.7 Copilot para Real-Time Intelligence"
      - "13.8 Copilot para SQL Database"
      - "13.9 Servicios de IA en Microsoft Fabric"
      - "13.10 Data Agent en Microsoft Fabric"
      - "13.10.1 Fabric Data Agent vs. Copilot"
      - "13.10.2 Trabajar con el Fabric Data Agent"
      - "13.11 Resumen"
  - slug: 14-precios-fabric
    order: 14
    part: "Parte III · Fabric en producción"
    title: "El modelo de precios de Fabric"
    summary: "Revisa capacidades, unidades de capacidad, almacenamiento, licencias, redes y precios de Fabric."
    topics:
      - "14.1 Cómputo y capacidades"
      - "14.1.1 Tipos de capacidad"
      - "14.1.2 Tamaños de capacidad"
      - "14.2 Qué es exactamente una unidad de capacidad (CU)"
      - "14.3 Bursting (y smoothing) de capacidad"
      - "14.4 Limitaciones de capacidad"
      - "14.5 Almacenamiento"
      - "14.6 Licencias de usuario"
      - "14.7 Redes"
      - "14.7.1 Diferencias regionales"
      - "14.7.2 Precios adicionales"
      - "14.8 Resumen"
  - slug: 15-administrar-monitorear-fabric
    order: 15
    part: "Parte III · Fabric en producción"
    title: "Administrar y monitorear Microsoft Fabric"
    summary: "Presenta el gobierno de datos, la administración de Fabric y sus herramientas de monitoreo."
    topics:
      - "15.1 Gobierno de datos con Microsoft Fabric"
      - "15.2 Administrar Microsoft Fabric"
      - "15.2.1 Estructura jerárquica de Microsoft Fabric"
      - "15.2.2 Trabajar con el portal de administración"
      - "15.3 Monitorear Microsoft Fabric"
      - "15.3.1 Monitor Hub"
      - "15.3.2 Capacity Metrics App"
      - "15.3.3 Microsoft Purview Hub"
      - "15.3.4 Admin Monitoring Workspace"
      - "15.4 Resumen"
  - slug: 16-seguridad-fabric
    order: 16
    part: "Parte III · Fabric en producción"
    title: "Seguridad en Microsoft Fabric"
    summary: "Detalla controles de acceso, seguridad de datos, descubrimiento y confianza en Fabric."
    topics:
      - "16.1 Acceso seguro a los datos en Microsoft Fabric"
      - "16.1.1 Control de acceso a nivel de workspace"
      - "16.1.2 Control de acceso a nivel de ítem"
      - "16.1.3 Seguridad a nivel de fila (RLS)"
      - "16.1.4 Seguridad a nivel de objeto y de columna"
      - "16.1.5 Control de acceso a nivel de carpeta"
      - "16.1.6 Modelo de seguridad de los shortcuts"
      - "16.1.7 Escenarios de seguridad comunes"
      - "16.2 Descubrimiento de datos y confianza"
      - "16.2.1 OneLake Catalog"
      - "16.2.2 Endorsement (certificación/promoción de ítems)"
      - "16.2.3 Etiquetas (tags)"
      - "16.2.4 Etiquetas de confidencialidad (sensitivity labels)"
      - "16.3 Resumen"
  - slug: 17-cicd-fabric
    order: 17
    part: "Parte III · Fabric en producción"
    title: "CI/CD en Microsoft Fabric"
    summary: "Compara opciones de CI/CD, gestión del ciclo de vida y automatización con las REST APIs de Fabric."
    topics:
      - "17.1 Opciones de flujo de trabajo de CI/CD"
      - "17.1.1 Integración con Git"
      - "17.1.2 Deployment Pipelines"
      - "17.2 Prácticas recomendadas para la gestión del ciclo de vida"
      - "17.3 Automatizar los flujos de CI/CD con las REST APIs de Fabric"
      - "17.4 Resumen"
  - slug: 18-guia-decision-fabric
    order: 18
    part: "Parte III · Fabric en producción"
    title: "Guía de decisión de Fabric: cuándo elegir qué"
    summary: "Cierra la ruta con criterios y escenarios para elegir motores, modos, ingesta y servicios de Fabric."
    topics:
      - "18.1 Cómo elegir la opción correcta"
      - "18.2 Elegir un motor analítico"
      - "18.2.1 Volumen de datos"
      - "18.2.2 Tipos de datos soportados"
      - "18.2.3 Lenguajes de programación soportados"
      - "18.2.4 Métodos de ingesta y de acceso a datos soportados"
      - "18.2.5 Control de acceso"
      - "18.3 Interoperabilidad de OneLake"
      - "18.4 Guía de decisión basada en escenarios"
      - "18.5 Azure SQL Database replicada (mirrored) vs. SQL Database"
      - "18.5.1 Escenario 1: aplicación web con datos operativos"
      - "18.5.2 Escenario 2: big data con información sensible"
      - "18.6 SQL Database en Fabric vs. Fabric Warehouse"
      - "18.6.1 Escenario 1: agregar big data para reportes analíticos"
      - "18.6.2 Escenario 2: reportes operativos casi en tiempo real con restricciones de base de datos aplicadas"
      - "18.7 Direct Lake vs. modo Import para modelos semánticos"
      - "18.7.1 Escenario 1: BI de autoservicio con Power Query"
      - "18.7.2 Escenario 2: requisito de reportes casi en tiempo real"
      - "18.7.3 Escenario 3: proceso de refresco de datos con alto consumo de recursos"
      - "18.7.4 Escenario 4: uso de tablas o columnas calculadas con DAX"
      - "18.7.5 Escenario 5: uso de vistas T-SQL"
      - "18.7.6 Escenario 6: RLS/OLS aplicados en el warehouse o en el SQL analytics endpoint del lakehouse"
      - "18.8 Todos los caminos llevan a OneLake: ¿cuál es el camino correcto?"
      - "18.9 Dataflow vs. Notebook vs. Pipeline vs. Mirroring vs. Shortcut"
      - "18.9.1 Escenario 1: ingestar datos tal cual desde un origen on-premises"
      - "18.9.2 Escenario 2: personalizar el proceso de escritura de datos"
      - "18.9.3 Escenario 3: transformar datos para la capa de servicio"
      - "18.10 ¿Usar V-Order o no?"
      - "18.11 Resumen"
---

La ruta sigue los 18 capítulos del temario de referencia en las tres partes del libro. Las cinco etapas de estudio conservan el ritmo propuesto de unas 18 semanas; el curso ofrece el índice y las prácticas de orientación, no el contenido interno de los capítulos.