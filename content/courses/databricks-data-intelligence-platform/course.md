---
slug: databricks-data-intelligence-platform
referenceFile: temario_databricks_data_intelligence_platform.md
title: "Databricks Data Intelligence Platform: Impulsando la Era Agéntica"
description: "Un recorrido por la plataforma Databricks, desde lakehouse y GenAI hasta ingeniería, gobierno, analítica SQL y un caso integrador."
category: Ingeniería de datos y cloud
categorySlug: ingenieria-datos-cloud
level: Avanzado
duration: "≈22 semanas · 5–8 h/semana"
order: 6
accent: green
icon: data
technologyIcons:
  - name: Databricks
    file: databricks
    extension: png
parts:
  - title: "Parte A · Panorama"
    duration: 1 semana
    practice: Explicar con un diagrama propio la evolución data warehouse → lake → lakehouse → plataforma de inteligencia de datos.
  - title: "Parte B · IA generativa y agentes"
    duration: 7 semanas
    practice: Construir un asistente RAG sencillo sobre documentos y evaluarlo con un criterio de calidad definido.
  - title: "Parte C · Aplicaciones, cómputo y MLOps para IA"
    duration: 5 semanas
    practice: Diseñar la arquitectura de una app que combine base OLTP, autorización por usuario y trazabilidad.
  - title: "Parte D · Ingeniería de datos y gobierno"
    duration: 6 semanas
    practice: Armar un pipeline medallion con ingesta, calidad y permisos por fila y columna.
  - title: "Parte E · Analítica SQL y costos"
    duration: 2 semanas
    practice: Crear un dashboard SQL y estimar el costo del cómputo que lo sostiene.
  - title: "Parte F · Caso integrador"
    duration: 1 semana
    practice: Documentar el caso como un diagrama de arquitectura y explicar cada decisión.
modules:
  - slug: 00-material-preliminar
    order: 0
    part: Material preliminar
    title: Material preliminar
    summary: Registra la introducción preliminar que figura en el índice de la referencia.
    topics:
      - "Introducción (pág. xxvii del libro; sin leer, solo figura en el índice)"
  - slug: 01-plataforma-databricks
    order: 1
    part: "Parte A · Panorama"
    title: "Plataforma Databricks: del lakehouse a la inteligencia de datos"
    summary: "Presenta la evolución de las plataformas de datos, el lakehouse y la plataforma de inteligencia de datos de Databricks."
    topics:
      - "1.1 Plataformas de datos: perspectiva histórica"
      - "1.2 El surgimiento del lakehouse"
      - "1.3 Qué es un lakehouse"
      - "1.4 Qué es el lakehouse de Databricks"
      - "1.5 Características clave de la plataforma Databricks Lakehouse"
      - "1.6 Presentación de la Databricks Data Intelligence Platform"
      - "1.7 De Databricks a Agent Bricks"
      - "1.8 Conclusión"
  - slug: 02-ia-generativa-databricks
    order: 2
    part: "Parte B · IA generativa y agentes"
    title: "IA generativa en Databricks: fundamentos, capacidades y casos de uso"
    summary: "Recorre capacidades de IA generativa en Databricks, ingeniería de prompts, RAG, búsqueda vectorial y ajuste fino."
    topics:
      - "2.1 Qué es la IA generativa"
      - "2.2 La IA generativa en Databricks"
      - "2.3 El recorrido de GenAI"
      - "2.4 Ingeniería de prompts"
      - "2.4.1 AI Playground"
      - "2.4.2 Casos de uso"
      - "2.4.3 Servidores MCP vs. funciones de Unity Catalog"
      - "2.5 Generación aumentada por recuperación (RAG)"
      - "2.5.1 Filtrado por metadatos"
      - "2.5.2 Enriquecimiento de resultados sin consultas adicionales (lookups)"
      - "2.6 Probar el índice de búsqueda vectorial"
      - "2.7 API de ajuste fino (fine-tuning) de Mosaic AI"
      - "2.7.1 Ejemplo de fine-tuning"
      - "2.8 Preentrenamiento"
      - "2.8.1 Caso de estudio: OLMo de AI2, un LLM realmente de código abierto"
      - "2.9 Precios de GenAI"
      - "2.9.1 Qué son los tokens y los tokenizadores"
      - "2.10 Conclusión"
  - slug: 03-agent-bricks
    order: 3
    part: "Parte B · IA generativa y agentes"
    title: "Agentes componibles con Agent Bricks: del prototipo a producción"
    summary: "Examina Agent Bricks, la iteración sobre calidad y la evaluación estructurada de LLM personalizados."
    topics:
      - "3.1 Agent Bricks: la solución sin código de Databricks para agentes en producción"
      - "3.2 Recorrido por Agent Bricks"
      - "3.2.1 Extracción de información"
      - "3.2.2 Optimización y producción"
      - "3.3 LLM personalizado (Custom LLM)"
      - "3.3.1 Iterar sobre la calidad"
      - "3.3.2 Añadir los criterios adecuados"
      - "3.3.3 Cómo hacer evaluaciones correctamente"
      - "3.3.4 Un marco de evaluación estructurado: el enfoque 3x3"
      - "3.3.5 Ejemplo real"
      - "3.4 Conclusión"
      - "3.4.1 De la orquestación a medida a los flujos integrados"
      - "3.4.2 Maximizar el valor de negocio"
  - slug: 04-agent-bricks-recuperacion-razonamiento-herramientas
    order: 4
    part: "Parte B · IA generativa y agentes"
    title: "Agent Bricks a fondo: arquitecturas de recuperación, razonamiento y herramientas"
    summary: "Aborda RAG, búsqueda por similitud, chunking y mejora de calidad para datos no estructurados."
    topics:
      - "4.1 RAG: el Knowledge Assistant"
      - "4.2 Búsqueda por similitud: la magia detrás de escena"
      - "4.2.1 Reordenamiento (reranking)"
      - "4.3 Infraestructura de búsqueda vectorial"
      - "4.4 Curso intensivo de chunking"
      - "4.4.1 Chunking de tamaño fijo"
      - "4.4.2 Chunking recursivo"
      - "4.4.3 Chunking semántico"
      - "4.4.4 Chunking basado en el documento"
      - "4.4.5 Chunking agéntico"
      - "4.5 Ejemplo práctico de RAG con datos no estructurados"
      - "4.6 Mejora de la calidad"
      - "4.6.1 Cuántas iteraciones hacen falta para mejorar la calidad"
      - "4.7 Conclusión"
  - slug: 05-patrones-diseno-agentes
    order: 5
    part: "Parte B · IA generativa y agentes"
    title: "Patrones de diseño de IA agéntica para sistemas empresariales"
    summary: "Presenta patrones agénticos empresariales, como uso de herramientas, reflexión, colaboración multiagente y ReAct."
    topics:
      - "5.1 Caso de estudio"
      - "5.2 Patrones agénticos a fondo"
      - "5.2.1 Visualizar agentes con LangGraph"
      - "5.2.2 Uso de herramientas (Tool Use)"
      - "5.2.3 Reflexión"
      - "5.2.4 Colaboración multiagente"
      - "5.2.5 ReAct (razonar + actuar)"
      - "5.3 Conclusión"
  - slug: 06-databricks-plataforma-agentica
    order: 6
    part: "Parte B · IA generativa y agentes"
    title: "Databricks como plataforma agéntica: orquestación, contexto y control"
    summary: "Revisa Data Intelligence, Genie, búsqueda, gobierno potenciado por IA y conectividad de la plataforma."
    topics:
      - "6.1 Data Intelligence"
      - "6.2 Data Intelligence a fondo"
      - "6.2.1 Genie Code (Databricks Assistant)"
      - "6.2.2 Gobierno potenciado por IA"
      - "6.2.3 Búsqueda y descubrimiento"
      - "6.2.4 AI/BI Genie"
      - "6.2.5 Cómo configurar Genie"
      - "6.2.6 Genie Deep Research"
      - "6.2.7 Servidores MCP de Databricks"
      - "6.3 Conclusión"
      - "6.3.1 Componentes centrales de la Data Intelligence Platform"
      - "6.3.2 Integración y conectividad"
  - slug: 07-evaluacion-agent-bricks
    order: 7
    part: "Parte B · IA generativa y agentes"
    title: "Ajuste de calidad y evaluación con Agent Bricks"
    summary: "Organiza la evaluación de agentes con MLflow, monitoreo, datasets y retroalimentación humana."
    topics:
      - "7.1 Evaluar la extracción de información y el LLM personalizado"
      - "7.2 Desarrollo guiado por evaluación con MLflow"
      - "7.3 Evaluación manual"
      - "7.4 Evaluación sistemática"
      - "7.5 Monitoreo"
      - "7.5.1 Databricks Traces"
      - "7.6 Dataset de evaluación"
      - "7.6.1 Nueva evaluación"
      - "7.6.2 Corregir respuestas"
      - "7.6.3 Knowledge Assistant y Multi-Agent Supervisor"
      - "7.7 Aprendizaje de agentes con retroalimentación humana (ALHF) en el Knowledge Assistant"
      - "7.8 Extender el paradigma al Multi-Agent Supervisor"
      - "7.9 Conclusión"
  - slug: 08-lakebase
    order: 8
    part: "Parte C · Aplicaciones, cómputo y MLOps para IA"
    title: "Lakebase: el motor OLTP para aplicaciones inteligentes"
    summary: "Describe Lakebase, sus funciones, sincronización gestionada y casos de uso para aplicaciones inteligentes."
    topics:
      - "8.1 Qué es Databricks Lakebase"
      - "8.2 Primeros pasos con Lakebase"
      - "8.3 La interfaz de Lakebase"
      - "8.3.1 Desacople de almacenamiento y cómputo"
      - "8.3.2 Copy-on-Write"
      - "8.3.3 Compartir datos entre Lakebase y el Lakehouse"
      - "8.4 Funciones centrales de Lakebase"
      - "8.5 Sincronización de datos gestionada"
      - "8.6 Lakebase: antes y después"
      - "8.6.1 La complejidad operativa"
      - "8.6.2 La capa de gobierno"
      - "8.6.3 Lakebase (almacenamiento relacional y clave-valor)"
      - "8.6.4 Base de datos vectorial (búsqueda semántica)"
      - "8.7 Casos de uso reales"
      - "8.8 Conclusión"
  - slug: 09-databricks-apps
    order: 9
    part: "Parte C · Aplicaciones, cómputo y MLOps para IA"
    title: "Cómo construir Databricks Apps seguras y listas para producción"
    summary: "Recorre la arquitectura, seguridad, autorización, despliegue y observabilidad de Databricks Apps."
    topics:
      - "9.1 Construir aplicaciones donde viven tus datos"
      - "9.2 Arquitectura central: base serverless y en contenedores"
      - "9.3 El plano de cómputo serverless"
      - "9.4 Aislamiento y seguridad por diseño"
      - "9.5 El entorno de ejecución"
      - "9.6 Unity Catalog como capa de gobierno"
      - "9.6.1 Distinguir permisos de autorización"
      - "9.7 Autorización de la aplicación (modelo de service principal)"
      - "9.8 Autorización del usuario (modelo «en nombre de»)"
      - "9.9 Del código a producción"
      - "9.9.1 Aplicaciones Python"
      - "9.9.2 Aplicaciones Node.js"
      - "9.10 Despliegue con Declarative Automation Bundles"
      - "9.11 Ejemplo de flujo de CI/CD"
      - "9.12 Auditoría y observabilidad"
      - "9.13 Integración con herramientas de monitoreo externas"
      - "9.14 Casos de uso estratégicos: más allá de los dashboards"
      - "9.15 Conclusión: el futuro de la plataforma de inteligencia de datos full-stack"
  - slug: 10-ai-runtime
    order: 10
    part: "Parte C · Aplicaciones, cómputo y MLOps para IA"
    title: "AI Runtime: cómputo elástico para cargas de trabajo de IA"
    summary: "Introduce AI Runtime, cómputo serverless y módulos de ejecución distribuida con Ray."
    topics:
      - "10.1 AI Runtime (GPU serverless)"
      - "10.2 La API serverless de un vistazo"
      - "10.2.1 CPU serverless para Machine Learning"
      - "10.2.2 Ray en Databricks Serverless GPU"
      - "10.2.3 Qué es Ray"
      - "10.2.4 La API de Serverless GPU"
      - "10.2.5 El módulo Launcher: @distributed y la orquestación"
      - "10.2.6 El módulo Runtime: el núcleo del procesamiento distribuido"
      - "10.2.6.1 World size"
      - "10.2.6.2 Global rank"
      - "10.2.6.3 Local rank"
      - "10.3 Ray: el «motor Spark» del entrenamiento de IA distribuido"
      - "10.4 Los frameworks de entrenamiento distribuido"
      - "10.5 Fine-tuning multimodal: donde brilla el stack de Ray"
      - "10.6 Conclusión"
  - slug: 11-mlflow-genai
    order: 11
    part: "Parte C · Aplicaciones, cómputo y MLOps para IA"
    title: "MLflow 3 y los agentes de GenAI"
    summary: "Explora trazabilidad, evaluación, Review App y optimización declarativa de prompts con DSPy."
    topics:
      - "11.1 Tracing (trazabilidad)"
      - "11.1.1 Auto Tracing"
      - "11.1.2 Alcance del auto-trace"
      - "11.1.3 Tracing personalizado"
      - "11.1.4 Decorador de función"
      - "11.1.5 Tracing por spans"
      - "11.2 Evaluación"
      - "11.2.1 Evaluar trazas con jueces LLM"
      - "11.2.2 Juez basado en plantillas"
      - "11.2.3 Jueces basados en guías"
      - "11.2.4 Crear jueces (scorers) desde la interfaz de MLflow"
      - "11.3 Review App: sesión de etiquetado"
      - "11.4 Optimización de prompts: adiós a la gestión manual de prompts"
      - "11.4.1 Introducción a DSPy"
      - "11.4.2 La configuración (The Setup)"
      - "11.4.3 El contrato (The Contract)"
      - "11.4.4 La estrategia (The Strategy)"
      - "11.4.5 El automejorador (The Self-Improver)"
      - "11.4.6 El resultado (The Output)"
      - "11.5 Conclusión"
      - "11.5.1 Observabilidad mediante tracing"
      - "11.5.2 Aseguramiento de calidad riguroso"
      - "11.5.3 Optimización declarativa con DSPy"
  - slug: 12-structured-streaming
    order: 12
    part: "Parte D · Ingeniería de datos y gobierno"
    title: "Inteligencia en tiempo real con Spark Structured Streaming"
    summary: "Presenta procesamiento de streams, gestión de estado, ventanas, watermark y casos de uso en tiempo real."
    topics:
      - "12.1 Los fundamentos de Structured Streaming"
      - "12.2 Structured Streaming"
      - "12.3 Spark Real-Time Mode"
      - "12.4 Triggers"
      - "12.5 Modos de salida"
      - "12.6 Agregación agrupada con ventanas"
      - "12.7 Gestión de estado"
      - "12.8 Manejo de llegadas tardías: watermark"
      - "12.9 Auto Loader"
      - "12.10 Spark Real-Time Mode a fondo"
      - "12.10.1 Arquitectura: procesamiento continuo vs. micro-batching"
      - "12.11 Gestión de estado avanzada"
      - "12.12 Caso de uso: seguimiento de acciones bursátiles en tiempo real"
      - "12.12.1 Solución: Spark Real-Time Mode y procesamiento con estado"
      - "12.13 Mejores prácticas de Structured Streaming"
      - "12.14 Machine Learning en tiempo real"
      - "12.15 Tienda online (online store)"
      - "12.15.1 Librerías especializadas: Tecton"
      - "12.16 Conclusión"
  - slug: 13-lakeflow-connect
    order: 13
    part: "Parte D · Ingeniería de datos y gobierno"
    title: "Lakeflow Connect: ingesta de datos para el lakehouse"
    summary: "Resume la ingesta desde nube y archivos, CDC, evolución de esquemas y gobierno unificado."
    topics:
      - "13.1 Ingesta desde la nube"
      - "13.2 Ingesta de archivos"
      - "13.2.1 Auto Loader"
      - "13.2.2 COPY INTO (heredado)"
      - "13.3 Más allá de la ingesta"
      - "13.3.1 Captura de datos de cambios (CDC)"
      - "13.3.2 Evolución automática de esquemas"
      - "13.3.3 Gobierno unificado con Unity Catalog"
      - "13.3.4 Zerobus: streaming directo a Delta"
      - "13.4 Conclusión"
  - slug: 14-unity-catalog
    order: 14
    part: "Parte D · Ingeniería de datos y gobierno"
    title: "Gobierno abierto de datos con Unity Catalog"
    summary: "Detalla organización, administración, seguridad, linaje y compartición de datos con Unity Catalog."
    topics:
      - "14.1 Qué es Databricks Unity Catalog"
      - "14.2 Unity Catalog: antes y después"
      - "14.3 Jerarquía de Unity Catalog"
      - "14.4 Roles de administración en Unity Catalog"
      - "14.4.1 Primeros pasos con Unity Catalog"
      - "14.4.2 Crear un metastore"
      - "14.5 Organizar los datos en Unity Catalog"
      - "14.6 Características clave de Unity Catalog"
      - "14.6.1 Metadatos y gestión de usuarios centralizados"
      - "14.6.2 Controles de acceso centralizados"
      - "14.7 Linaje de datos"
      - "14.8 Auditoría de acceso a datos"
      - "14.9 Búsqueda y descubrimiento de datos"
      - "14.10 Seguridad a nivel de fila y enmascaramiento a nivel de columna"
      - "14.10.1 Filtros de fila"
      - "14.10.2 Crear un filtro de fila"
      - "14.10.3 Aplicar el filtro de fila a una tabla"
      - "14.10.4 Máscaras de columna"
      - "14.10.5 Vistas dinámicas vs. filtros de fila y máscaras de columna"
      - "14.11 Delta Sharing"
      - "14.11.1 Un estándar abierto para compartir datos"
      - "14.11.2 Cómo funciona Delta Sharing"
      - "14.11.3 Delta Sharing: versión Iceberg"
      - "14.11.4 La guerra de los catálogos"
      - "14.12 Conclusión"
      - "14.12.1 Capacidades clave de gobierno"
      - "14.12.2 Compartición abierta de datos"
  - slug: 15-delta-lake
    order: 15
    part: "Parte D · Ingeniería de datos y gobierno"
    title: "Delta Lake: la base de datos e IA confiables"
    summary: "Revisa el log de transacciones, funciones, evolución de esquemas, optimización y compartición de Delta Lake."
    topics:
      - "15.1 Los retos de otros formatos"
      - "15.2 Qué es Delta Lake"
      - "15.3 Log de transacciones: la fuente única de verdad"
      - "15.3.1 Entender el protocolo del log de transacciones"
      - "15.3.2 Operación DELETE tradicional (Copy-on-Write)"
      - "15.3.3 Deletion Vectors (Merge-on-Read)"
      - "15.4 Delta Lake: arquitectura medallion"
      - "15.5 Funciones clave de Delta Lake"
      - "15.5.1 Update, delete y upsert en tablas Delta"
      - "15.5.2 Evolución de esquemas"
      - "15.6 Time Travel"
      - "15.7 Clonar tablas Delta"
      - "15.8 Columnas generadas"
      - "15.9 Change Data Feed"
      - "15.9.1 Cómo funciona CDF"
      - "15.9.2 Aplicación en CDC (captura de datos de cambios)"
      - "15.9.3 Otros casos de uso"
      - "15.10 Universal Format"
      - "15.11 Optimización de Delta"
      - "15.12 Liquid Clustering"
      - "15.12.1 Trabajar con Liquid Clustering"
      - "15.12.2 Limitaciones actuales"
      - "15.13 Predictive I/O"
      - "15.13.1 ML/IA al rescate"
      - "15.14 Delta Lake 4.0"
      - "15.14.1 Delta Connect (soporte para Spark Connect)"
      - "15.14.2 UniForm (Universal Format) ampliado"
      - "15.14.3 Delta Kernel"
      - "15.15 Delta Sharing"
      - "15.15.1 Casos de uso de Delta Sharing"
      - "15.16 Conclusión"
  - slug: 16-lakeflow-declarative-pipelines
    order: 16
    part: "Parte D · Ingeniería de datos y gobierno"
    title: "Lakeflow Declarative Pipelines: gestión de flujos de datos e IA"
    summary: "Presenta pipelines declarativos para ingesta, detección de fraude, calidad, registro y monitoreo."
    topics:
      - "16.1 Qué son los pipelines declarativos"
      - "16.1.1 Ingesta de datos con Lakeflow Declarative Pipelines"
      - "16.1.2 Detección de fraude en tiempo real con Lakeflow"
      - "16.1.3 Deduplicación de eventos en streaming"
      - "16.1.4 La API AUTO CDC"
      - "16.1.5 Garantizar la calidad de los datos en tiempo real"
      - "16.2 Lakeflow Designer"
      - "16.2.1 Tipo de tarea Pipeline"
      - "16.3 Registro (logging) y monitoreo"
      - "16.4 Conclusión"
  - slug: 17-databricks-sql
    order: 17
    part: "Parte E · Analítica SQL y costos"
    title: "Data warehousing con Databricks SQL"
    summary: "Recorre SQL Warehouses, dashboards, restricciones, funciones de IA e integración con herramientas de BI."
    topics:
      - "17.1 Qué es Databricks SQL"
      - "17.2 SQL Warehouses"
      - "17.2.1 Photon"
      - "17.2.2 Editor SQL"
      - "17.2.3 Introducción a los AI/BI Dashboards"
      - "17.2.4 Alertas"
      - "17.2.5 Historial de consultas y perfil de consulta"
      - "17.2.6 Cómputo serverless"
      - "17.3 Constraints (restricciones) en DBSQL"
      - "17.3.1 Constraints en Databricks"
      - "17.3.2 Constraints aplicadas (enforced)"
      - "17.3.3 Constraints informativas: clave primaria y clave foránea"
      - "17.4 Streaming Tables y Materialized Views"
      - "17.4.1 Streaming Tables"
      - "17.4.2 Materialized Views: crear una"
      - "17.4.3 Materialized Views: refrescar una"
      - "17.5 Lakehouse Federation"
      - "17.6 Funciones de IA en DBSQL"
      - "17.6.1 Consumir modelos LLM en DBSQL"
      - "17.6.2 Funciones personalizadas respaldadas por un endpoint de serving serverless"
      - "17.7 Integrar herramientas de BI con Databricks"
      - "17.7.1 Publicar en Power BI Online desde Databricks"
      - "17.7.2 Conectar Power BI Desktop a Databricks"
      - "17.8 Conclusión"
  - slug: 18-precios-observabilidad
    order: 18
    part: "Parte E · Analítica SQL y costos"
    title: "Precios de Databricks y observabilidad con System Tables"
    summary: "Examina costos de plataforma e infraestructura, gestión de costos y observabilidad con System Tables."
    topics:
      - "18.1 Costos asociados a la plataforma Databricks"
      - "18.2 Costos de infraestructura en la nube"
      - "18.3 Precios de Databricks"
      - "18.3.1 Qué son las Databricks Units (DBU)"
      - "18.3.2 Precios de los SQL Warehouses"
      - "18.4 Mejores prácticas de gestión de costos"
      - "18.5 Observabilidad en Databricks: System Tables"
      - "18.5.1 Introducción a las System Tables"
      - "18.5.2 Esquemas y tablas comunes disponibles"
      - "18.5.3 Ejemplo: tabla de uso de facturación (billing usage)"
      - "18.6 Conclusión"
  - slug: 19-productos-inteligentes-genai
    order: 19
    part: "Parte F · Caso integrador"
    title: "De la idea a la creación: construir productos inteligentes con GenAI"
    summary: "Cierra la ruta con un caso integrador de producto inteligente y su arquitectura de extremo a extremo."
    topics:
      - "19.1 El planteamiento del problema"
      - "19.2 Arquitectura de extremo a extremo"
      - "19.2.1 Ingesta de datos"
      - "19.2.2 Carga de archivos multimedia"
      - "19.2.3 Bounding box (cuadros delimitadores)"
      - "19.2.4 Ciclo de fine-tuning"
      - "19.2.5 Despliegue"
      - "19.2.6 Agente de investigación profunda (Deep Research Agent)"
      - "19.3 Conclusión: de los píxeles a salvar vidas"
---

La ruta sigue los 19 capítulos del temario de referencia y su agrupación de estudio en seis partes. El alcance se limita al índice y a las prácticas propuestas para cada parte; no sustituye el contenido del libro ni de la plataforma.