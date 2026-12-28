# Temario Completo: Databricks Data Intelligence Platform (Impulsando la Era Agéntica)

> **Fuente:** *Databricks Data Intelligence Platform: Powering the Agentic Era*, 2.ª edición (Jason Yip, Nikhil Gupta, Marcin Wojtyczka; Apress, 2026), 482 páginas en el PDF. El temario sigue el índice impreso del libro; los títulos están redactados en español con mis propias palabras. Los nombres de productos y funciones de Databricks (*Delta Lake*, *Unity Catalog*, *Lakeflow*, *Agent Bricks*, etc.) y los términos técnicos estándar se mantienen tal cual.
>
> **Pág.** indica la página impresa del libro donde empieza cada capítulo (no la del PDF).
>
> **Agrupación en partes:** el libro **no** está dividido en partes. Las 6 partes de este temario son una agrupación mía para dar secuencia de estudio (ver sección 4).
>
> **Relación con tu roadmap DA+BI:** se conecta con los módulos **14–16** (modelado, arquitecturas, ETL y pipelines), **18** (Machine Learning) y **22** (gobierno de datos), pero aplicados a una plataforma concreta.

---

## 1. Mapa de Ruta (Diagrama en Texto Plano)

```text
[DATABRICKS DATA INTELLIGENCE PLATFORM — del lakehouse a los agentes de IA]
        │
        ▼
╔═ PARTE A · PANORAMA ═╗
  [Cap. 1  Del Lakehouse a la plataforma de inteligencia de datos]
╚══════════════════════╝
        │
        ▼
╔═ PARTE B · IA GENERATIVA Y AGENTES ═╗
  [Cap. 2  IA generativa en Databricks]
        ▼
  [Cap. 3  Agentes componibles con Agent Bricks]
        ▼
  [Cap. 4  Agent Bricks a fondo: recuperación, razonamiento y herramientas]
        ▼
  [Cap. 5  Patrones de diseño agéntico para sistemas empresariales]
        ▼
  [Cap. 6  Databricks como plataforma agéntica]
        ▼
  [Cap. 7  Ajuste de calidad y evaluación con Agent Bricks]
╚═════════════════════════════════════╝
        │
        ▼
╔═ PARTE C · APLICACIONES, CÓMPUTO Y MLOPS PARA IA ═╗
  [Cap. 8  Lakebase: motor OLTP para aplicaciones inteligentes]
        ▼
  [Cap. 9  Databricks Apps seguras y listas para producción]
        ▼
  [Cap. 10 AI Runtime: cómputo elástico para cargas de IA]
        ▼
  [Cap. 11 MLflow 3 y los agentes de GenAI]
╚═══════════════════════════════════════════════════╝
        │
        ▼
╔═ PARTE D · INGENIERÍA DE DATOS Y GOBIERNO ═╗
  [Cap. 12 Inteligencia en tiempo real con Structured Streaming]
        ▼
  [Cap. 13 Lakeflow Connect: ingesta]
        ▼
  [Cap. 14 Gobierno abierto con Unity Catalog]
        ▼
  [Cap. 15 Delta Lake: base de datos e IA confiables]
        ▼
  [Cap. 16 Lakeflow Declarative Pipelines]
╚════════════════════════════════════════════╝
        │
        ▼
╔═ PARTE E · ANALÍTICA SQL Y COSTOS ═╗
  [Cap. 17 Data warehousing con Databricks SQL]
        ▼
  [Cap. 18 Precios y observabilidad con System Tables]
╚════════════════════════════════════╝
        │
        ▼
╔═ PARTE F · CASO INTEGRADOR ═╗
  [Cap. 19 De la idea a la creación: productos inteligentes con GenAI]
╚═════════════════════════════╝
```

---

## 2. Índice Decimal Completo

### Material preliminar
* **0.1** Introducción *(pág. xxvii del libro; sin leer, solo figura en el índice)*

---

# PARTE A — PANORAMA

### Capítulo 1: PLATAFORMA DATABRICKS: DEL LAKEHOUSE A LA INTELIGENCIA DE DATOS *(pág. 1)*
* **1.1** Plataformas de datos: perspectiva histórica
* **1.2** El surgimiento del lakehouse
* **1.3** Qué es un lakehouse
* **1.4** Qué es el lakehouse de Databricks
* **1.5** Características clave de la plataforma Databricks Lakehouse
* **1.6** Presentación de la Databricks Data Intelligence Platform
* **1.7** De Databricks a Agent Bricks
* **1.8** Conclusión

---

# PARTE B — IA GENERATIVA Y AGENTES

### Capítulo 2: IA GENERATIVA EN DATABRICKS: FUNDAMENTOS, CAPACIDADES Y CASOS DE USO *(pág. 15)*
* **2.1** Qué es la IA generativa
* **2.2** La IA generativa en Databricks
* **2.3** El recorrido de GenAI
* **2.4** Ingeniería de prompts
  * **2.4.1** AI Playground
  * **2.4.2** Casos de uso
  * **2.4.3** Servidores MCP vs. funciones de Unity Catalog
* **2.5** Generación aumentada por recuperación (RAG)
  * **2.5.1** Filtrado por metadatos
  * **2.5.2** Enriquecimiento de resultados sin consultas adicionales (lookups)
* **2.6** Probar el índice de búsqueda vectorial
* **2.7** API de ajuste fino (fine-tuning) de Mosaic AI
  * **2.7.1** Ejemplo de fine-tuning
* **2.8** Preentrenamiento
  * **2.8.1** Caso de estudio: OLMo de AI2, un LLM realmente de código abierto
* **2.9** Precios de GenAI
  * **2.9.1** Qué son los tokens y los tokenizadores
* **2.10** Conclusión

### Capítulo 3: AGENTES COMPONIBLES CON AGENT BRICKS: DEL PROTOTIPO A PRODUCCIÓN *(pág. 37)*
* **3.1** Agent Bricks: la solución sin código de Databricks para agentes en producción
* **3.2** Recorrido por Agent Bricks
  * **3.2.1** Extracción de información
  * **3.2.2** Optimización y producción
* **3.3** LLM personalizado (Custom LLM)
  * **3.3.1** Iterar sobre la calidad
  * **3.3.2** Añadir los criterios adecuados
  * **3.3.3** Cómo hacer evaluaciones correctamente
  * **3.3.4** Un marco de evaluación estructurado: el enfoque 3x3
  * **3.3.5** Ejemplo real
* **3.4** Conclusión
  * **3.4.1** De la orquestación a medida a los flujos integrados
  * **3.4.2** Maximizar el valor de negocio

### Capítulo 4: AGENT BRICKS A FONDO: ARQUITECTURAS DE RECUPERACIÓN, RAZONAMIENTO Y HERRAMIENTAS *(pág. 61)*
* **4.1** RAG: el Knowledge Assistant
* **4.2** Búsqueda por similitud: la magia detrás de escena
  * **4.2.1** Reordenamiento (reranking)
* **4.3** Infraestructura de búsqueda vectorial
* **4.4** Curso intensivo de chunking
  * **4.4.1** Chunking de tamaño fijo
  * **4.4.2** Chunking recursivo
  * **4.4.3** Chunking semántico
  * **4.4.4** Chunking basado en el documento
  * **4.4.5** Chunking agéntico
* **4.5** Ejemplo práctico de RAG con datos no estructurados
* **4.6** Mejora de la calidad
  * **4.6.1** Cuántas iteraciones hacen falta para mejorar la calidad
* **4.7** Conclusión

### Capítulo 5: PATRONES DE DISEÑO DE IA AGÉNTICA PARA SISTEMAS EMPRESARIALES *(pág. 87)*
* **5.1** Caso de estudio
* **5.2** Patrones agénticos a fondo
  * **5.2.1** Visualizar agentes con LangGraph
  * **5.2.2** Uso de herramientas (Tool Use)
  * **5.2.3** Reflexión
  * **5.2.4** Colaboración multiagente
  * **5.2.5** ReAct (razonar + actuar)
* **5.3** Conclusión

### Capítulo 6: DATABRICKS COMO PLATAFORMA AGÉNTICA: ORQUESTACIÓN, CONTEXTO Y CONTROL *(pág. 125)*
* **6.1** Data Intelligence
* **6.2** Data Intelligence a fondo
  * **6.2.1** Genie Code (Databricks Assistant)
  * **6.2.2** Gobierno potenciado por IA
  * **6.2.3** Búsqueda y descubrimiento
  * **6.2.4** AI/BI Genie
  * **6.2.5** Cómo configurar Genie
  * **6.2.6** Genie Deep Research
  * **6.2.7** Servidores MCP de Databricks
* **6.3** Conclusión
  * **6.3.1** Componentes centrales de la Data Intelligence Platform
  * **6.3.2** Integración y conectividad

### Capítulo 7: AJUSTE DE CALIDAD Y EVALUACIÓN CON AGENT BRICKS *(pág. 153)*
* **7.1** Evaluar la extracción de información y el LLM personalizado
* **7.2** Desarrollo guiado por evaluación con MLflow
* **7.3** Evaluación manual
* **7.4** Evaluación sistemática
* **7.5** Monitoreo
  * **7.5.1** Databricks Traces
* **7.6** Dataset de evaluación
  * **7.6.1** Nueva evaluación
  * **7.6.2** Corregir respuestas
  * **7.6.3** Knowledge Assistant y Multi-Agent Supervisor
* **7.7** Aprendizaje de agentes con retroalimentación humana (ALHF) en el Knowledge Assistant
* **7.8** Extender el paradigma al Multi-Agent Supervisor
* **7.9** Conclusión

---

# PARTE C — APLICACIONES, CÓMPUTO Y MLOPS PARA IA

### Capítulo 8: LAKEBASE: EL MOTOR OLTP PARA APLICACIONES INTELIGENTES *(pág. 167)*
* **8.1** Qué es Databricks Lakebase
* **8.2** Primeros pasos con Lakebase
* **8.3** La interfaz de Lakebase
  * **8.3.1** Desacople de almacenamiento y cómputo
  * **8.3.2** Copy-on-Write
  * **8.3.3** Compartir datos entre Lakebase y el Lakehouse
* **8.4** Funciones centrales de Lakebase
* **8.5** Sincronización de datos gestionada
* **8.6** Lakebase: antes y después
  * **8.6.1** La complejidad operativa
  * **8.6.2** La capa de gobierno
  * **8.6.3** Lakebase (almacenamiento relacional y clave-valor)
  * **8.6.4** Base de datos vectorial (búsqueda semántica)
* **8.7** Casos de uso reales
* **8.8** Conclusión

### Capítulo 9: CÓMO CONSTRUIR DATABRICKS APPS SEGURAS Y LISTAS PARA PRODUCCIÓN *(pág. 187)*
* **9.1** Construir aplicaciones donde viven tus datos
* **9.2** Arquitectura central: base serverless y en contenedores
* **9.3** El plano de cómputo serverless
* **9.4** Aislamiento y seguridad por diseño
* **9.5** El entorno de ejecución
* **9.6** Unity Catalog como capa de gobierno
  * **9.6.1** Distinguir permisos de autorización
* **9.7** Autorización de la aplicación (modelo de service principal)
* **9.8** Autorización del usuario (modelo «en nombre de»)
* **9.9** Del código a producción
  * **9.9.1** Aplicaciones Python
  * **9.9.2** Aplicaciones Node.js
* **9.10** Despliegue con Declarative Automation Bundles
* **9.11** Ejemplo de flujo de CI/CD
* **9.12** Auditoría y observabilidad
* **9.13** Integración con herramientas de monitoreo externas
* **9.14** Casos de uso estratégicos: más allá de los dashboards
* **9.15** Conclusión: el futuro de la plataforma de inteligencia de datos full-stack

### Capítulo 10: AI RUNTIME: CÓMPUTO ELÁSTICO PARA CARGAS DE TRABAJO DE IA *(pág. 207)*
* **10.1** AI Runtime (GPU serverless)
* **10.2** La API serverless de un vistazo
  * **10.2.1** CPU serverless para Machine Learning
  * **10.2.2** Ray en Databricks Serverless GPU
  * **10.2.3** Qué es Ray
  * **10.2.4** La API de Serverless GPU
  * **10.2.5** El módulo Launcher: `@distributed` y la orquestación
  * **10.2.6** El módulo Runtime: el núcleo del procesamiento distribuido
    * **10.2.6.1** World size
    * **10.2.6.2** Global rank
    * **10.2.6.3** Local rank
* **10.3** Ray: el «motor Spark» del entrenamiento de IA distribuido
* **10.4** Los frameworks de entrenamiento distribuido
* **10.5** Fine-tuning multimodal: donde brilla el stack de Ray
* **10.6** Conclusión

### Capítulo 11: MLFLOW 3 Y LOS AGENTES DE GENAI *(pág. 235)*
* **11.1** Tracing (trazabilidad)
  * **11.1.1** Auto Tracing
  * **11.1.2** Alcance del auto-trace
  * **11.1.3** Tracing personalizado
  * **11.1.4** Decorador de función
  * **11.1.5** Tracing por spans
* **11.2** Evaluación
  * **11.2.1** Evaluar trazas con jueces LLM
  * **11.2.2** Juez basado en plantillas
  * **11.2.3** Jueces basados en guías
  * **11.2.4** Crear jueces (scorers) desde la interfaz de MLflow
* **11.3** Review App: sesión de etiquetado
* **11.4** Optimización de prompts: adiós a la gestión manual de prompts
  * **11.4.1** Introducción a DSPy
  * **11.4.2** La configuración (The Setup)
  * **11.4.3** El contrato (The Contract)
  * **11.4.4** La estrategia (The Strategy)
  * **11.4.5** El automejorador (The Self-Improver)
  * **11.4.6** El resultado (The Output)
* **11.5** Conclusión
  * **11.5.1** Observabilidad mediante tracing
  * **11.5.2** Aseguramiento de calidad riguroso
  * **11.5.3** Optimización declarativa con DSPy

---

# PARTE D — INGENIERÍA DE DATOS Y GOBIERNO

### Capítulo 12: INTELIGENCIA EN TIEMPO REAL CON SPARK STRUCTURED STREAMING *(pág. 263)*
* **12.1** Los fundamentos de Structured Streaming
* **12.2** Structured Streaming
* **12.3** Spark Real-Time Mode
* **12.4** Triggers
* **12.5** Modos de salida
* **12.6** Agregación agrupada con ventanas
* **12.7** Gestión de estado
* **12.8** Manejo de llegadas tardías: watermark
* **12.9** Auto Loader
* **12.10** Spark Real-Time Mode a fondo
  * **12.10.1** Arquitectura: procesamiento continuo vs. micro-batching
* **12.11** Gestión de estado avanzada
* **12.12** Caso de uso: seguimiento de acciones bursátiles en tiempo real
  * **12.12.1** Solución: Spark Real-Time Mode y procesamiento con estado
* **12.13** Mejores prácticas de Structured Streaming
* **12.14** Machine Learning en tiempo real
* **12.15** Tienda online (online store)
  * **12.15.1** Librerías especializadas: Tecton
* **12.16** Conclusión

### Capítulo 13: LAKEFLOW CONNECT: INGESTA DE DATOS PARA EL LAKEHOUSE *(pág. 287)*
* **13.1** Ingesta desde la nube
* **13.2** Ingesta de archivos
  * **13.2.1** Auto Loader
  * **13.2.2** COPY INTO (heredado)
* **13.3** Más allá de la ingesta
  * **13.3.1** Captura de datos de cambios (CDC)
  * **13.3.2** Evolución automática de esquemas
  * **13.3.3** Gobierno unificado con Unity Catalog
  * **13.3.4** Zerobus: streaming directo a Delta
* **13.4** Conclusión

### Capítulo 14: GOBIERNO ABIERTO DE DATOS CON UNITY CATALOG *(pág. 307)*
* **14.1** Qué es Databricks Unity Catalog
* **14.2** Unity Catalog: antes y después
* **14.3** Jerarquía de Unity Catalog
* **14.4** Roles de administración en Unity Catalog
  * **14.4.1** Primeros pasos con Unity Catalog
  * **14.4.2** Crear un metastore
* **14.5** Organizar los datos en Unity Catalog
* **14.6** Características clave de Unity Catalog
  * **14.6.1** Metadatos y gestión de usuarios centralizados
  * **14.6.2** Controles de acceso centralizados
* **14.7** Linaje de datos
* **14.8** Auditoría de acceso a datos
* **14.9** Búsqueda y descubrimiento de datos
* **14.10** Seguridad a nivel de fila y enmascaramiento a nivel de columna
  * **14.10.1** Filtros de fila
  * **14.10.2** Crear un filtro de fila
  * **14.10.3** Aplicar el filtro de fila a una tabla
  * **14.10.4** Máscaras de columna
  * **14.10.5** Vistas dinámicas vs. filtros de fila y máscaras de columna
* **14.11** Delta Sharing
  * **14.11.1** Un estándar abierto para compartir datos
  * **14.11.2** Cómo funciona Delta Sharing
  * **14.11.3** Delta Sharing: versión Iceberg
  * **14.11.4** La guerra de los catálogos
* **14.12** Conclusión
  * **14.12.1** Capacidades clave de gobierno
  * **14.12.2** Compartición abierta de datos

### Capítulo 15: DELTA LAKE: LA BASE DE DATOS E IA CONFIABLES *(pág. 331)*
* **15.1** Los retos de otros formatos
* **15.2** Qué es Delta Lake
* **15.3** Log de transacciones: la fuente única de verdad
  * **15.3.1** Entender el protocolo del log de transacciones
  * **15.3.2** Operación DELETE tradicional (Copy-on-Write)
  * **15.3.3** Deletion Vectors (Merge-on-Read)
* **15.4** Delta Lake: arquitectura medallion
* **15.5** Funciones clave de Delta Lake
  * **15.5.1** Update, delete y upsert en tablas Delta
  * **15.5.2** Evolución de esquemas
* **15.6** Time Travel
* **15.7** Clonar tablas Delta
* **15.8** Columnas generadas
* **15.9** Change Data Feed
  * **15.9.1** Cómo funciona CDF
  * **15.9.2** Aplicación en CDC (captura de datos de cambios)
  * **15.9.3** Otros casos de uso
* **15.10** Universal Format
* **15.11** Optimización de Delta
* **15.12** Liquid Clustering
  * **15.12.1** Trabajar con Liquid Clustering
  * **15.12.2** Limitaciones actuales
* **15.13** Predictive I/O
  * **15.13.1** ML/IA al rescate
* **15.14** Delta Lake 4.0
  * **15.14.1** Delta Connect (soporte para Spark Connect)
  * **15.14.2** UniForm (Universal Format) ampliado
  * **15.14.3** Delta Kernel
* **15.15** Delta Sharing
  * **15.15.1** Casos de uso de Delta Sharing
* **15.16** Conclusión

### Capítulo 16: LAKEFLOW DECLARATIVE PIPELINES: GESTIÓN DE FLUJOS DE DATOS E IA *(pág. 361)*
* **16.1** Qué son los pipelines declarativos
  * **16.1.1** Ingesta de datos con Lakeflow Declarative Pipelines
  * **16.1.2** Detección de fraude en tiempo real con Lakeflow
  * **16.1.3** Deduplicación de eventos en streaming
  * **16.1.4** La API AUTO CDC
  * **16.1.5** Garantizar la calidad de los datos en tiempo real
* **16.2** Lakeflow Designer
  * **16.2.1** Tipo de tarea Pipeline
* **16.3** Registro (logging) y monitoreo
* **16.4** Conclusión

---

# PARTE E — ANALÍTICA SQL Y COSTOS

### Capítulo 17: DATA WAREHOUSING CON DATABRICKS SQL *(pág. 377)*
* **17.1** Qué es Databricks SQL
* **17.2** SQL Warehouses
  * **17.2.1** Photon
  * **17.2.2** Editor SQL
  * **17.2.3** Introducción a los AI/BI Dashboards
  * **17.2.4** Alertas
  * **17.2.5** Historial de consultas y perfil de consulta
  * **17.2.6** Cómputo serverless
* **17.3** Constraints (restricciones) en DBSQL
  * **17.3.1** Constraints en Databricks
  * **17.3.2** Constraints aplicadas (enforced)
  * **17.3.3** Constraints informativas: clave primaria y clave foránea
* **17.4** Streaming Tables y Materialized Views
  * **17.4.1** Streaming Tables
  * **17.4.2** Materialized Views: crear una
  * **17.4.3** Materialized Views: refrescar una
* **17.5** Lakehouse Federation
* **17.6** Funciones de IA en DBSQL
  * **17.6.1** Consumir modelos LLM en DBSQL
  * **17.6.2** Funciones personalizadas respaldadas por un endpoint de serving serverless
* **17.7** Integrar herramientas de BI con Databricks
  * **17.7.1** Publicar en Power BI Online desde Databricks
  * **17.7.2** Conectar Power BI Desktop a Databricks
* **17.8** Conclusión

### Capítulo 18: PRECIOS DE DATABRICKS Y OBSERVABILIDAD CON SYSTEM TABLES *(pág. 405)*
* **18.1** Costos asociados a la plataforma Databricks
* **18.2** Costos de infraestructura en la nube
* **18.3** Precios de Databricks
  * **18.3.1** Qué son las Databricks Units (DBU)
  * **18.3.2** Precios de los SQL Warehouses
* **18.4** Mejores prácticas de gestión de costos
* **18.5** Observabilidad en Databricks: System Tables
  * **18.5.1** Introducción a las System Tables
  * **18.5.2** Esquemas y tablas comunes disponibles
  * **18.5.3** Ejemplo: tabla de uso de facturación (billing usage)
* **18.6** Conclusión

---

# PARTE F — CASO INTEGRADOR

### Capítulo 19: DE LA IDEA A LA CREACIÓN: CONSTRUIR PRODUCTOS INTELIGENTES CON GENAI *(pág. 421)*
* **19.1** El planteamiento del problema
* **19.2** Arquitectura de extremo a extremo
  * **19.2.1** Ingesta de datos
  * **19.2.2** Carga de archivos multimedia
  * **19.2.3** Bounding box (cuadros delimitadores)
  * **19.2.4** Ciclo de fine-tuning
  * **19.2.5** Despliegue
  * **19.2.6** Agente de investigación profunda (Deep Research Agent)
* **19.3** Conclusión: de los píxeles a salvar vidas

---

## 3. Propuesta de ritmo (mía, no viene del libro)

| Parte | Capítulos | Duración sugerida | Práctica sugerida |
|---|---|---|---|
| **A. Panorama** | 1 | 1 semana | Explicar con un diagrama propio la evolución data warehouse → lake → lakehouse → plataforma de inteligencia de datos. |
| **B. IA generativa y agentes** | 2–7 | 7 semanas | Construir un asistente RAG sencillo sobre documentos y evaluarlo con un criterio de calidad definido. |
| **C. Apps, cómputo y MLOps** | 8–11 | 5 semanas | Diseñar la arquitectura de una app que combine base OLTP, autorización por usuario y trazabilidad. |
| **D. Ingeniería de datos y gobierno** | 12–16 | 6 semanas | Armar un pipeline medallion con ingesta, calidad y permisos por fila/columna. |
| **E. SQL y costos** | 17–18 | 2 semanas | Crear un dashboard SQL y estimar el costo del cómputo que lo sostiene. |
| **F. Caso integrador** | 19 | 1 semana | Documentar el caso como un diagrama de arquitectura y explicar cada decisión. |

Total aproximado: **~22 semanas** a ritmo de 5–8 h/semana. Es una carga alta porque el libro cubre toda la plataforma; si tu curso es de análisis de datos, las Partes D y E son el núcleo y B y C pueden ser opcionales.

---

## 4. Notas de fidelidad (qué es verificado y qué es inferido)

1. **Fuente del índice:** el temario sale del índice impreso (capa de texto del PDF, páginas romanas v–xvi). Los 19 capítulos y sus subapartados están incluidos. No incluí el índice alfabético final (pág. 449) ni los textos de autores, reseñas y el apartado de patrocinio (Tredence).
2. **Jerarquía inferida por mí:** el texto extraído del índice pierde parte de la sangría, así que el nivel (sección o subsección) de algunos apartados lo decidí por contexto. Los casos menos seguros están en el **capítulo 17** (si *Lakehouse Federation*, las funciones de IA y la integración con BI son secciones propias o subapartados de *Materialized Views*) y en el **capítulo 10** (los niveles bajo la API de Serverless GPU). Los nombres de los apartados sí son los del índice.
3. **Títulos truncados en el índice:** cuatro aparecían cortados en el texto extraído (*Delta Lake 4.*, *For Node.*, *Dynamic Views vs.* y *Continuous Processing vs.*). Los completé buscando el título completo en el cuerpo del libro (Delta Lake 4.0; Node.js; Dynamic Views vs. Row Filters and Column Masks; Continuous Processing vs. Micro-Batching).
4. **Páginas con poco texto:** el PDF tiene 9 páginas con muy poco texto extraíble (1, 2, 4, 55, 71, 107, 158, 304 y 413). Las revisé en una hoja de contacto de baja resolución: son la portada, la portadilla, la dedicatoria y capturas de pantalla de la interfaz de Databricks, que no cambian el temario. **No leí el contenido interno de los capítulos**, solo su índice y las líneas donde aparecen los títulos truncados, por lo que este temario describe qué cubre el libro, no el detalle de cada sección.
5. **Licencia del libro (importante si lo vas a publicar):** la página de derechos de autor indica que el libro es de acceso abierto bajo **CC BY-NC-ND 4.0** y que esa licencia **no da permiso para compartir material adaptado derivado del libro o de partes de él**. Un temario redactado a partir del índice podría considerarse material derivado. Para estudio personal no hay problema aparente; si piensas **publicarlo** (blog, GitHub, curso) o usarlo comercialmente, conviene que verifiques los términos de la licencia o consultes a quien corresponda. Esto no es asesoría legal.
6. **Las partes, duraciones y prácticas** son decisiones de diseño mías; no vienen del libro.
