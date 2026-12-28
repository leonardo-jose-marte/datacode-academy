# Temario Completo: Fundamentos de Microsoft Fabric (Diseño de Soluciones de Analítica de Extremo a Extremo)

> **Fuente:** *Fundamentals of Microsoft Fabric: Designing End-to-End Analytics Solutions* (Nikola Ilic y Ben Weissman, O'Reilly, 2025), 672 páginas en el PDF. El temario sigue la estructura de marcadores (índice) del PDF; los títulos están redactados en español con mis propias palabras. Los nombres de productos y funciones de Fabric (*OneLake*, *Lakehouse*, *Eventstream*, *Direct Lake*, etc.) y los términos técnicos estándar se mantienen tal cual.
>
> **Pág. PDF** indica la página del archivo PDF donde empieza cada capítulo. **No coincide con la numeración impresa del libro**, porque este PDF es una conversión de un EPUB y no trae numeración propia.
>
> **Relación con tu roadmap DA+BI:** aplica de forma concreta los módulos **13 (plataformas de BI y Power BI)**, **14–15 (modelado, lakehouse y warehouse)**, **16 (ETL y pipelines)** y **22 (gobierno y seguridad de datos)** sobre una plataforma única.
>
> **Nivel esperado (según el propio libro):** los autores indican que no explican en profundidad los conceptos básicos (por ejemplo, «qué es un data warehouse») y asumen una base previa en el área de cada lector. Encaja como curso posterior a los fundamentos.

---

## 1. Mapa de Ruta (Diagrama en Texto Plano)

```text
[MICROSOFT FABRIC — de los fundamentos a producción]
        │
        ▼
╔═ PARTE I · LA BASE DE FABRIC ═╗
  [Cap. 1  ¿Qué es Microsoft Fabric?]
        ▼
  [Cap. 2  Primeros pasos con Fabric]
        ▼
  [Cap. 3  Todos los caminos llevan a OneLake]
╚═══════════════════════════════╝
        │
        ▼
╔═ PARTE II · LAS FUNCIONES: INMERSIÓN PROFUNDA ═╗
  [Cap. 4  Data Factory]
        ▼
  [Cap. 5  Data Engineering]
        ▼
  [Cap. 6  Data Warehousing]
        ▼
  [Cap. 7  Data Science en Fabric]
        ▼
  [Cap. 8  Real-Time Intelligence]
        ▼
  [Cap. 9  Power BI]
        ▼
  [Cap. 10 SQL Databases]
        ▼
  [Cap. 11 Mirroring]
        ▼
  [Cap. 12 API de Fabric para GraphQL]
        ▼
  [Cap. 13 IA y Copilots]
╚════════════════════════════════════════════════╝
        │
        ▼
╔═ PARTE III · FABRIC EN PRODUCCIÓN ═╗
  [Cap. 14 El modelo de precios de Fabric]
        ▼
  [Cap. 15 Administración y monitoreo]
        ▼
  [Cap. 16 Seguridad]
        ▼
  [Cap. 17 CI/CD]
        ▼
  [Cap. 18 Guía de decisión: cuándo elegir qué]
╚════════════════════════════════════╝
```

---

## 2. Índice Decimal Completo

### Material preliminar
* **0.1** Prólogo: la visión de Fabric en tres pilares (plataforma de datos de extremo a extremo, arquitectura abierta basada en data lake, y análisis con IA para todo usuario de negocio)
* **0.2** Prefacio: propósito del libro, a quién va dirigido, cómo está organizado en tres partes y convenciones tipográficas

---

# PARTE I — LA BASE DE FABRIC

### Capítulo 1: ¿QUÉ ES MICROSOFT FABRIC? *(pág. PDF 15)*
* **1.1** El porqué y el qué de Microsoft Fabric
* **1.2** El panorama general
  * **1.2.1** Workspaces y dominios
  * **1.2.2** OneLake
  * **1.2.3** Data Factory
  * **1.2.4** Data Engineering
  * **1.2.5** Data Warehouse
  * **1.2.6** Data Science
  * **1.2.7** Real-Time Intelligence
  * **1.2.8** Power BI
  * **1.2.9** Databases
* **1.3** Soluciones por industria
* **1.4** Copilots
* **1.5** El modelo de precios de Fabric
* **1.6** Resumen

### Capítulo 2: PRIMEROS PASOS CON MICROSOFT FABRIC *(pág. PDF 31)*
* **2.1** Crear una cuenta de Azure
* **2.2** Habilitar Fabric
* **2.3** Primeros pasos con Fabric
* **2.4** Crear un workspace
* **2.5** Construir un lakehouse
* **2.6** Construir un warehouse
* **2.7** Visualizar datos de Fabric en Power BI
* **2.8** Resumen

### Capítulo 3: TODOS LOS CAMINOS LLEVAN A ONELAKE *(pág. PDF 63)*
* **3.1** Panorama de los data lakes
  * **3.1.1** Evolución de las soluciones de almacenamiento de datos
  * **3.1.2** La importancia de los data lakes
* **3.2** Introducción a OneLake
  * **3.2.1** Separación de cómputo y almacenamiento
  * **3.2.2** File Explorer
  * **3.2.3** Qué hace único a OneLake
* **3.3** El fundamento de OneLake
  * **3.3.1** Formatos Delta e Iceberg
  * **3.3.2** Interoperabilidad
  * **3.3.3** Escalabilidad y rendimiento
  * **3.3.4** Datos almacenados en OneLake
* **3.4** Organizar los datos en OneLake
  * **3.4.1** Dominios
  * **3.4.2** Workspaces
  * **3.4.3** Diferencias clave entre dominios y workspaces
* **3.5** Ingestar datos hacia OneLake e integrarlos con él
  * **3.5.1** Métodos de ingesta de datos
  * **3.5.2** Mecanismos de integración
* **3.6** OneLake Catalog
* **3.7** OneLake Explorer
* **3.8** Resumen

---

# PARTE II — LAS FUNCIONES: INMERSIÓN PROFUNDA

### Capítulo 4: DATA FACTORY *(pág. PDF 101)*
* **4.1** Pipelines
* **4.2** Guía paso a paso de un pipeline de datos
  * **4.2.1** Mover y transformar datos
  * **4.2.2** Comparar las funciones de movimiento de datos
  * **4.2.3** Ampliar la orquestación de datos
  * **4.2.4** Programaciones y triggers
* **4.3** Apache Airflow
* **4.4** Resumen

### Capítulo 5: DATA ENGINEERING *(pág. PDF 135)*
* **5.1** Fundamentos de un lakehouse
* **5.2** Lakehouses vs. data lakes
* **5.3** La arquitectura medallion
* **5.4** Lakehouses en Microsoft Fabric
  * **5.4.1** Esquemas del lakehouse
  * **5.4.2** Integrar datos en un lakehouse
  * **5.4.3** Consultar y trabajar con los datos del lakehouse
  * **5.4.4** Aprovechar Spark para la ingeniería de datos
* **5.5** Ejemplo paso a paso: construir un pipeline ETL en un notebook
* **5.6** Resumen

### Capítulo 6: DATA WAREHOUSING *(pág. PDF 159)*
* **6.1** Fundamentos del data warehousing
* **6.2** Warehouses vs. lakehouses
* **6.3** Warehouses en Microsoft Fabric
  * **6.3.1** Integrar datos en un warehouse
  * **6.3.2** Consultar un warehouse
  * **6.3.3** Elementos de un data warehouse de Fabric
  * **6.3.4** Data warehouses de Fabric vs. motores SQL tradicionales
  * **6.3.5** Limitaciones de T-SQL
* **6.4** Resumen

### Capítulo 7: DATA SCIENCE EN MICROSOFT FABRIC *(pág. PDF 175)*
* **7.1** MLflow
  * **7.1.1** Seguimiento de experimentos para pronóstico de ventas
  * **7.1.2** Desplegar modelos como REST APIs para apoyar a equipos no técnicos
  * **7.1.3** Gestionar versiones de modelos
* **7.2** SynapseML
* **7.3** AutoML
* **7.4** Semantic Link
  * **7.4.1** Visualizar dependencias en el modelo semántico
  * **7.4.2** Optimizar modelos semánticos con las reglas de Best Practice Analyzer
  * **7.4.3** Traducir modelos semánticos
  * **7.4.4** Migrar modelos semánticos existentes a Direct Lake
  * **7.4.5** Enriquecer la capa gold
* **7.5** Resumen

### Capítulo 8: REAL-TIME INTELLIGENCE *(pág. PDF 201)*
* **8.1** Qué es el procesamiento de streams
* **8.2** Real-Time Hub
* **8.3** Eventstreams
* **8.4** Eventhouse y base de datos KQL
  * **8.4.1** Eventhouse
  * **8.4.2** Base de datos KQL
* **8.5** Consultar y visualizar datos en Real-Time Intelligence
  * **8.5.1** KQL Queryset
  * **8.5.2** Dashboards en tiempo real
  * **8.5.3** Visualizar datos con Power BI
* **8.6** Activator
  * **8.6.1** Conceptos centrales de Activator
  * **8.6.2** Entender el ítem Activator
  * **8.6.3** Trabajar con datos de Power BI
  * **8.6.4** Trabajar con datos de Real-Time Hub
* **8.7** Más allá de los escenarios básicos
  * **8.7.1** Disparar ítems de Fabric
  * **8.7.2** Crear acciones personalizadas para activar flujos de Power Automate
* **8.8** Resumen

### Capítulo 9: POWER BI *(pág. PDF 253)*
* **9.1** Cargas de trabajo de Power BI antes de Fabric
  * **9.1.1** Modo Import: rendimiento ultrarrápido
  * **9.1.2** Modo DirectQuery: reportes en tiempo real
* **9.2** Cargas de trabajo de Power BI en Microsoft Fabric
  * **9.2.1** Entender el modo Direct Lake
  * **9.2.2** Prerrequisitos
  * **9.2.3** Dos «sabores» de Direct Lake
  * **9.2.4** Modelo semántico predeterminado vs. personalizado
  * **9.2.5** Sincronizar el modelo semántico con OneLake
* **9.3** Conceptos clave de Direct Lake
  * **9.3.1** Cómo funciona Direct Lake
  * **9.3.2** Refresco del modelo semántico Direct Lake (framing)
  * **9.3.3** Transcodificación (cargar columnas en memoria)
  * **9.3.4** Temperatura
* **9.4** Guardrails (límites de protección) de Direct Lake
* **9.5** Controlar DirectLakeBehavior en modelos semánticos Direct Lake sobre SQL
* **9.6** Limitaciones de Direct Lake
* **9.7** Resumen

### Capítulo 10: SQL DATABASES *(pág. PDF 299)*
* **10.1** Por qué bases de datos SQL en Fabric
* **10.2** El papel de la IA
* **10.3** Eficiencia operativa
* **10.4** Características clave de las bases de datos SQL
  * **10.4.1** Simplicidad y operación autónoma
  * **10.4.2** Integración y optimización con IA
  * **10.4.3** Gobierno y seguridad integrados
  * **10.4.4** Integración con DevOps
* **10.5** Almacenamiento unificado con OneLake
  * **10.5.1** Interfaz GraphQL
  * **10.5.2** Ingesta y consulta de datos
* **10.6** Guía paso a paso para construir y administrar bases de datos SQL
* **10.7** Resumen

### Capítulo 11: MIRRORING *(pág. PDF 324)*
* **11.1** Qué es Mirroring
* **11.2** Requisitos de Mirroring
  * **11.2.1** Habilitar Mirroring en tu tenant
  * **11.2.2** Redes
  * **11.2.3** Limitaciones de los datos de origen
* **11.3** Guía paso a paso para replicar desde Azure SQL DB
  * **11.3.1** Identidad administrada asignada por el sistema (SAMI)
  * **11.3.2** Conceder acceso a Fabric mediante un principal de base de datos
  * **11.3.3** Crear una base de datos Azure SQL replicada (mirrored)
* **11.4** Fabric Link no es lo mismo
* **11.5** Resumen

### Capítulo 12: MICROSOFT FABRIC API PARA GRAPHQL *(pág. PDF 344)*
* **12.1** Operaciones centrales de GraphQL
* **12.2** Trabajar con GraphQL en Fabric
  * **12.2.1** Consultar datos con API for GraphQL
  * **12.2.2** Crear relaciones
  * **12.2.3** Hacer cambios mediante mutaciones
* **12.3** Ir más allá con variables
* **12.4** Resumen

### Capítulo 13: IA Y COPILOTS *(pág. PDF 365)*
* **13.1** Qué es Copilot
* **13.2** Habilitar Copilot en Microsoft Fabric
* **13.3** Copilot para Data Factory
* **13.4** Copilot para Data Engineering y Data Science
* **13.5** Copilot para Data Warehouse
* **13.6** Copilot para Power BI
  * **13.6.1** Preparar el modelo semántico para Copilot
  * **13.6.2** Crear reportes en el servicio de Power BI o en Power BI Desktop
  * **13.6.3** Resumir el contenido de un reporte en el panel de Copilot
  * **13.6.4** Escribir DAX con Copilot
* **13.7** Copilot para Real-Time Intelligence
* **13.8** Copilot para SQL Database
* **13.9** Servicios de IA en Microsoft Fabric
* **13.10** Data Agent en Microsoft Fabric
  * **13.10.1** Fabric Data Agent vs. Copilot
  * **13.10.2** Trabajar con el Fabric Data Agent
* **13.11** Resumen

---

# PARTE III — FABRIC EN PRODUCCIÓN

### Capítulo 14: EL MODELO DE PRECIOS DE FABRIC *(pág. PDF 423)*
* **14.1** Cómputo y capacidades
  * **14.1.1** Tipos de capacidad
  * **14.1.2** Tamaños de capacidad
* **14.2** Qué es exactamente una unidad de capacidad (CU)
* **14.3** Bursting (y smoothing) de capacidad
* **14.4** Limitaciones de capacidad
* **14.5** Almacenamiento
* **14.6** Licencias de usuario
* **14.7** Redes
  * **14.7.1** Diferencias regionales
  * **14.7.2** Precios adicionales
* **14.8** Resumen

### Capítulo 15: ADMINISTRAR Y MONITOREAR MICROSOFT FABRIC *(pág. PDF 439)*
* **15.1** Gobierno de datos con Microsoft Fabric
* **15.2** Administrar Microsoft Fabric
  * **15.2.1** Estructura jerárquica de Microsoft Fabric
  * **15.2.2** Trabajar con el portal de administración
* **15.3** Monitorear Microsoft Fabric
  * **15.3.1** Monitor Hub
  * **15.3.2** Capacity Metrics App
  * **15.3.3** Microsoft Purview Hub
  * **15.3.4** Admin Monitoring Workspace
* **15.4** Resumen

### Capítulo 16: SEGURIDAD EN MICROSOFT FABRIC *(pág. PDF 467)*
* **16.1** Acceso seguro a los datos en Microsoft Fabric
  * **16.1.1** Control de acceso a nivel de workspace
  * **16.1.2** Control de acceso a nivel de ítem
  * **16.1.3** Seguridad a nivel de fila (RLS)
  * **16.1.4** Seguridad a nivel de objeto y de columna
  * **16.1.5** Control de acceso a nivel de carpeta
  * **16.1.6** Modelo de seguridad de los shortcuts
  * **16.1.7** Escenarios de seguridad comunes
* **16.2** Descubrimiento de datos y confianza
  * **16.2.1** OneLake Catalog
  * **16.2.2** Endorsement (certificación/promoción de ítems)
  * **16.2.3** Etiquetas (tags)
  * **16.2.4** Etiquetas de confidencialidad (sensitivity labels)
* **16.3** Resumen

### Capítulo 17: CI/CD EN MICROSOFT FABRIC *(pág. PDF 511)*
* **17.1** Opciones de flujo de trabajo de CI/CD
  * **17.1.1** Integración con Git
  * **17.1.2** Deployment Pipelines
* **17.2** Prácticas recomendadas para la gestión del ciclo de vida
* **17.3** Automatizar los flujos de CI/CD con las REST APIs de Fabric
* **17.4** Resumen

### Capítulo 18: GUÍA DE DECISIÓN DE FABRIC: CUÁNDO ELEGIR QUÉ *(pág. PDF 539)*
* **18.1** Cómo elegir la opción correcta
* **18.2** Elegir un motor analítico
  * **18.2.1** Volumen de datos
  * **18.2.2** Tipos de datos soportados
  * **18.2.3** Lenguajes de programación soportados
  * **18.2.4** Métodos de ingesta y de acceso a datos soportados
  * **18.2.5** Control de acceso
* **18.3** Interoperabilidad de OneLake
* **18.4** Guía de decisión basada en escenarios
* **18.5** Azure SQL Database replicada (mirrored) vs. SQL Database
  * **18.5.1** Escenario 1: aplicación web con datos operativos
  * **18.5.2** Escenario 2: big data con información sensible
* **18.6** SQL Database en Fabric vs. Fabric Warehouse
  * **18.6.1** Escenario 1: agregar big data para reportes analíticos
  * **18.6.2** Escenario 2: reportes operativos casi en tiempo real con restricciones de base de datos aplicadas
* **18.7** Direct Lake vs. modo Import para modelos semánticos
  * **18.7.1** Escenario 1: BI de autoservicio con Power Query
  * **18.7.2** Escenario 2: requisito de reportes casi en tiempo real
  * **18.7.3** Escenario 3: proceso de refresco de datos con alto consumo de recursos
  * **18.7.4** Escenario 4: uso de tablas o columnas calculadas con DAX
  * **18.7.5** Escenario 5: uso de vistas T-SQL
  * **18.7.6** Escenario 6: RLS/OLS aplicados en el warehouse o en el SQL analytics endpoint del lakehouse
* **18.8** Todos los caminos llevan a OneLake: ¿cuál es el camino correcto?
* **18.9** Dataflow vs. Notebook vs. Pipeline vs. Mirroring vs. Shortcut
  * **18.9.1** Escenario 1: ingestar datos tal cual desde un origen on-premises
  * **18.9.2** Escenario 2: personalizar el proceso de escritura de datos
  * **18.9.3** Escenario 3: transformar datos para la capa de servicio
* **18.10** ¿Usar V-Order o no?
* **18.11** Resumen

---

## 3. Propuesta de ritmo (mía, no viene del libro)

| Parte | Capítulos | Duración sugerida | Práctica sugerida |
|---|---|---|---|
| **I. La base** | 1–3 | 2 semanas | Crear un workspace con un lakehouse y un warehouse, y conectar un reporte de Power BI. |
| **II. Funciones (ingeniería de datos)** | 4–6 | 4 semanas | Construir un pipeline que mueva datos y los transforme en capas medallion (bronze, silver, gold). |
| **II. Funciones (ciencia de datos y tiempo real)** | 7–8 | 3 semanas | Entrenar un modelo con seguimiento de experimentos y montar un flujo sencillo de eventos con una alerta. |
| **II. Funciones (consumo y servicios)** | 9–13 | 5 semanas | Crear un modelo semántico en Direct Lake y probar a mano Copilot y Data Agent sobre él. |
| **III. Producción** | 14–18 | 4 semanas | Escribir una guía de decisión propia para un caso: qué motor, qué modo de ingesta y qué seguridad. |

Total aproximado: **~18 semanas** a ritmo de 5–8 h/semana. Para un curso orientado a análisis de datos y BI, los capítulos 2, 3, 5, 6, 9 y 16 son el núcleo; los capítulos 10–12 (SQL Databases, Mirroring y GraphQL) se pueden dejar como opcionales.

---

## 4. Notas de fidelidad (qué es verificado y qué es inferido)

1. **Fuente de la estructura:** a diferencia de los libros anteriores, este PDF trae **marcadores integrados** que reflejan los capítulos y sus subapartados, y esos marcadores son la fuente del temario. Como los niveles vienen del propio archivo, la jerarquía no está inferida por mí. Los 18 capítulos y sus subapartados están incluidos. No incluí el índice alfabético (PDF pág. 585 en adelante) ni la sección «About the Authors».
2. **Páginas PDF, no impresas:** al ser una conversión de EPUB, las páginas citadas son las del archivo PDF (672 en total). Pueden no coincidir con ninguna edición impresa.
3. **Un título corregido:** en el marcador del capítulo 18, el escenario 2 de «SQL Database en Fabric vs. Fabric Warehouse» aparece con una frase duplicada por error en el archivo (*Enforced Database Constraints* repetido). Lo escribí una sola vez.
4. **Páginas con poco texto:** el PDF tiene 36 páginas con muy poco texto extraíble. Las revisé todas en una hoja de contacto de baja resolución: son la portada, la portadilla, capturas de pantalla de la interfaz de Fabric y diagramas, más algunas páginas que solo contienen una o dos líneas de texto al final de un capítulo. No encontré páginas de contenido escaneadas. Por ser de baja resolución, no puedo descartar algún detalle pequeño.
5. **Alcance de la lectura:** solo leí la estructura del libro y sus primeras páginas (prólogo, prefacio, introducción a la Parte I). **No leí el contenido interno de los capítulos**, por lo que este temario describe qué cubre el libro, no el detalle de cada sección.
6. **Derechos de autor:** la página de créditos reserva todos los derechos (O'Reilly). Los títulos están redactados con mis palabras, pero si vas a **publicar** este temario o usarlo en un curso comercial, conviene que verifiques que no infrinja los términos de uso. Esto no es asesoría legal.
7. **Las duraciones, el ritmo y las prácticas** son decisiones de diseño mías; no vienen del libro.
8. **Producto en evolución:** el prólogo del propio libro avisa de que Fabric cambia constantemente y que se publican funciones nuevas cada semana. Los nombres de funciones y su disponibilidad pueden haber cambiado desde la fecha de publicación (junio de 2025).
