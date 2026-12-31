# Temario Completo: Fundamentos de la Ingeniería de Datos (Planifica y construye sistemas de datos robustos)

> **Fuente:** *Fundamentals of Data Engineering: Plan and Build Robust Data Systems* (Joe Reis y Matt Housley, O'Reilly, 1.ª edición, junio de 2022), 544 páginas en el PDF. El temario sigue la estructura de marcadores (índice) del PDF; los títulos están redactados en español con mis propias palabras. Los nombres de tecnologías y conceptos estándar (`Data Lake`, `ETL`, `CDC`, `Kafka`, `Airflow`, `FinOps`, etc.) se mantienen en inglés porque así se usan en la industria.
>
> **Pág. PDF** indica la página del archivo PDF donde empieza cada capítulo. **No coincide con la numeración impresa del libro.**
>
> **Partes:** las 3 partes de este temario son las del propio libro (Fundamentos y bloques de construcción, El ciclo de vida en profundidad, y Seguridad, privacidad y futuro), más los dos apéndices.
>
> **Relación con tu ruta de cursos (inferencia mía):** profundiza, con enfoque de ingeniería de datos, los módulos **14 a 16** del roadmap DA+BI (modelado para BI, arquitecturas de datos y ETL) y se complementa con el temario de *Deciphering Data Architectures* que hicimos antes.

---

## 1. Mapa de Ruta (Diagrama en Texto Plano)

```text
[INGENIERÍA DE DATOS — del ciclo de vida a la práctica]
        │
        ▼
╔═ PARTE I · FUNDAMENTOS Y BLOQUES DE CONSTRUCCIÓN ═╗
  [Cap. 1  La ingeniería de datos, descrita]
        ▼
  [Cap. 2  El ciclo de vida de la ingeniería de datos]
        ▼
  [Cap. 3  Diseñar una buena arquitectura de datos]
        ▼
  [Cap. 4  Elegir tecnologías a lo largo del ciclo de vida]
╚════════════════════════════════════════════════════╝
        │
        ▼
╔═ PARTE II · EL CICLO DE VIDA EN PROFUNDIDAD ═╗
  [Cap. 5  Generación de datos en sistemas de origen]
        ▼
  [Cap. 6  Almacenamiento]
        ▼
  [Cap. 7  Ingesta]
        ▼
  [Cap. 8  Consultas, modelado y transformación]
        ▼
  [Cap. 9  Servir datos: analítica, ML y ETL inverso]
╚══════════════════════════════════════════════╝
        │
        ▼
╔═ PARTE III · SEGURIDAD, PRIVACIDAD Y FUTURO ═╗
  [Cap. 10 Seguridad y privacidad]
        ▼
  [Cap. 11 El futuro de la ingeniería de datos]
╚══════════════════════════════════════════════╝
        │
        ▼
╔═ APÉNDICES ═╗
  [Apéndice A  Detalles técnicos de serialización y compresión]
  [Apéndice B  Redes en la nube]
╚═════════════╝
```

---

## 2. Índice Decimal Completo

### Material preliminar
* **0.1** Prefacio *(pág. PDF 5)*
  * **0.1.1** Lo que este libro no es
  * **0.1.2** De qué trata este libro
  * **0.1.3** A quién va dirigido
  * **0.1.4** Requisitos previos
  * **0.1.5** Qué aprenderás y cómo mejorará tus capacidades
  * **0.1.6** Esquema del libro
  * **0.1.7** Convenciones usadas en el libro
  * **0.1.8** Cómo contactar con los autores y agradecimientos

---

# PARTE I — FUNDAMENTOS Y BLOQUES DE CONSTRUCCIÓN *(pág. PDF 17)*

### Capítulo 1: LA INGENIERÍA DE DATOS, DESCRITA *(pág. PDF 18)*
* **1.1** ¿Qué es la ingeniería de datos?
  * **1.1.1** Definición de ingeniería de datos
  * **1.1.2** El ciclo de vida de la ingeniería de datos
  * **1.1.3** Evolución del ingeniero de datos
  * **1.1.4** Ingeniería de datos y ciencia de datos
* **1.2** Habilidades y actividades de la ingeniería de datos
  * **1.2.1** Madurez de los datos y el ingeniero de datos
  * **1.2.2** Formación y habilidades de un ingeniero de datos
  * **1.2.3** Responsabilidades de negocio
  * **1.2.4** Responsabilidades técnicas
  * **1.2.5** El continuo de roles de ingeniería de datos, de la A a la B
* **1.3** Ingenieros de datos dentro de una organización
  * **1.3.1** Ingenieros orientados hacia dentro frente a hacia fuera
  * **1.3.2** Ingenieros de datos y otros roles técnicos
  * **1.3.3** Ingenieros de datos y liderazgo del negocio
* **1.4** Conclusión
* **1.5** Recursos adicionales

### Capítulo 2: EL CICLO DE VIDA DE LA INGENIERÍA DE DATOS *(pág. PDF 60)*
* **2.1** ¿Qué es el ciclo de vida de la ingeniería de datos?
  * **2.1.1** El ciclo de vida de los datos frente al de la ingeniería de datos
  * **2.1.2** Generación: sistemas de origen
  * **2.1.3** Almacenamiento
  * **2.1.4** Ingesta
  * **2.1.5** Transformación
  * **2.1.6** Servir datos
* **2.2** Grandes corrientes transversales (undercurrents) del ciclo de vida
  * **2.2.1** Seguridad
  * **2.2.2** Gestión de datos
  * **2.2.3** Orquestación
  * **2.2.4** DataOps
  * **2.2.5** Arquitectura de datos
  * **2.2.6** Ingeniería de software
* **2.3** Conclusión
* **2.4** Recursos adicionales

### Capítulo 3: DISEÑAR UNA BUENA ARQUITECTURA DE DATOS *(pág. PDF 111)*
* **3.1** ¿Qué es la arquitectura de datos?
  * **3.1.1** Arquitectura empresarial, definida
  * **3.1.2** Arquitectura de datos, definida
  * **3.1.3** Una «buena» arquitectura de datos
* **3.2** Principios de una buena arquitectura de datos
  * **3.2.1** Principio 1: elegir con cuidado los componentes comunes
  * **3.2.2** Principio 2: planificar para el fallo
  * **3.2.3** Principio 3: diseñar para la escalabilidad
  * **3.2.4** Principio 4: la arquitectura es liderazgo
  * **3.2.5** Principio 5: estar siempre arquitecturando
  * **3.2.6** Principio 6: construir sistemas débilmente acoplados
  * **3.2.7** Principio 7: tomar decisiones reversibles
  * **3.2.8** Principio 8: priorizar la seguridad
  * **3.2.9** Principio 9: adoptar FinOps
* **3.3** Grandes conceptos de arquitectura
  * **3.3.1** Dominios y servicios
  * **3.3.2** Sistemas distribuidos, escalabilidad y diseño para el fallo
  * **3.3.3** Acoplamiento fuerte frente a débil: capas, monolitos y microservicios
  * **3.3.4** Acceso de usuarios: un solo inquilino frente a multiinquilino
  * **3.3.5** Arquitectura dirigida por eventos
  * **3.3.6** Proyectos brownfield frente a greenfield
* **3.4** Ejemplos y tipos de arquitectura de datos
  * **3.4.1** Data warehouse
  * **3.4.2** Data lake
  * **3.4.3** Convergencia, data lakes de nueva generación y la plataforma de datos
  * **3.4.4** El Modern Data Stack
  * **3.4.5** Arquitectura Lambda
  * **3.4.6** Arquitectura Kappa
  * **3.4.7** El modelo Dataflow y la unificación de lotes y streaming
  * **3.4.8** Arquitectura para IoT
  * **3.4.9** Data Mesh
  * **3.4.10** Otros ejemplos de arquitectura de datos
* **3.5** ¿Quién participa en el diseño de una arquitectura de datos?
* **3.6** Conclusión
* **3.7** Recursos adicionales

### Capítulo 4: ELEGIR TECNOLOGÍAS A LO LARGO DEL CICLO DE VIDA *(pág. PDF 171)*
* **4.1** Tamaño y capacidades del equipo
* **4.2** Rapidez de llegada al mercado
* **4.3** Interoperabilidad
* **4.4** Optimización de costos y valor de negocio
  * **4.4.1** Costo total de propiedad
  * **4.4.2** Costo de oportunidad total de propiedad
  * **4.4.3** FinOps
* **4.5** Hoy frente al futuro: tecnologías inmutables frente a transitorias
  * **4.5.1** Nuestro consejo
* **4.6** Ubicación
  * **4.6.1** On premises
  * **4.6.2** Nube
  * **4.6.3** Nube híbrida
  * **4.6.4** Multicloud
  * **4.6.5** Descentralizado: blockchain y el edge
  * **4.6.6** Nuestro consejo
  * **4.6.7** Argumentos a favor de la repatriación desde la nube
* **4.7** Construir frente a comprar
  * **4.7.1** Software de código abierto
  * **4.7.2** «Jardines amurallados» propietarios
  * **4.7.3** Nuestro consejo
* **4.8** Monolito frente a modular
  * **4.8.1** Monolito
  * **4.8.2** Modularidad
  * **4.8.3** El patrón del monolito distribuido
  * **4.8.4** Nuestro consejo
* **4.9** Serverless frente a servidores
  * **4.9.1** Serverless
  * **4.9.2** Contenedores
  * **4.9.3** Cuándo tiene sentido gestionar infraestructura
  * **4.9.4** Nuestro consejo
* **4.10** Optimización, rendimiento y las «guerras de benchmarks»
  * **4.10.1** Big data… de los años 90
  * **4.10.2** Comparaciones de costos sin sentido
  * **4.10.3** Optimización asimétrica
  * **4.10.4** Caveat emptor (que el comprador se cuide)
* **4.11** Las corrientes transversales y su impacto en la elección de tecnologías
  * **4.11.1** Gestión de datos
  * **4.11.2** DataOps
  * **4.11.3** Arquitectura de datos
  * **4.11.4** Ejemplo de orquestación: Airflow
  * **4.11.5** Ingeniería de software
* **4.12** Conclusión

---

# PARTE II — EL CICLO DE VIDA DE LA INGENIERÍA DE DATOS EN PROFUNDIDAD *(pág. PDF 224)*

### Capítulo 5: GENERACIÓN DE DATOS EN SISTEMAS DE ORIGEN *(pág. PDF 225)*
* **5.1** Fuentes de datos: ¿cómo se crean los datos?
* **5.2** Sistemas de origen: ideas principales
  * **5.2.1** Archivos y datos no estructurados
  * **5.2.2** APIs
  * **5.2.3** Bases de datos de aplicación (sistemas OLTP)
  * **5.2.4** Sistemas de procesamiento analítico en línea (OLAP)
  * **5.2.5** Captura de datos de cambios (CDC)
  * **5.2.6** Logs
  * **5.2.7** Logs de bases de datos
  * **5.2.8** CRUD
  * **5.2.9** Solo inserciones (insert-only)
  * **5.2.10** Mensajes y streams
  * **5.2.11** Tipos de tiempo
* **5.3** Detalles prácticos de los sistemas de origen
  * **5.3.1** Bases de datos
  * **5.3.2** APIs
  * **5.3.3** Compartición de datos
  * **5.3.4** Fuentes de datos de terceros
  * **5.3.5** Colas de mensajes y plataformas de streaming de eventos
* **5.4** Con quién trabajarás
* **5.5** Las corrientes transversales y su impacto en los sistemas de origen
  * **5.5.1** Seguridad
  * **5.5.2** Gestión de datos
  * **5.5.3** DataOps
  * **5.5.4** Arquitectura de datos
  * **5.5.5** Orquestación
  * **5.5.6** Ingeniería de software
* **5.6** Conclusión
* **5.7** Recursos adicionales

### Capítulo 6: ALMACENAMIENTO *(pág. PDF 276)*
* **6.1** Ingredientes en bruto del almacenamiento de datos
  * **6.1.1** Disco duro magnético
  * **6.1.2** Unidad de estado sólido
  * **6.1.3** Memoria de acceso aleatorio (RAM)
  * **6.1.4** Redes y CPU
  * **6.1.5** Serialización
  * **6.1.6** Compresión
  * **6.1.7** Caché
* **6.2** Sistemas de almacenamiento de datos
  * **6.2.1** Una sola máquina frente a almacenamiento distribuido
  * **6.2.2** Consistencia eventual frente a consistencia fuerte
  * **6.2.3** Almacenamiento de archivos
  * **6.2.4** Almacenamiento en bloques
  * **6.2.5** Almacenamiento de objetos
  * **6.2.6** Sistemas de almacenamiento en caché y en memoria
  * **6.2.7** El sistema de archivos distribuido de Hadoop (HDFS)
  * **6.2.8** Almacenamiento de streaming
  * **6.2.9** Índices, particionamiento y clustering
* **6.3** Abstracciones de almacenamiento de la ingeniería de datos
  * **6.3.1** El data warehouse
  * **6.3.2** El data lake
  * **6.3.3** El data lakehouse
  * **6.3.4** Plataformas de datos
  * **6.3.5** Arquitectura de almacenamiento de streaming a lotes
* **6.4** Grandes ideas y tendencias del almacenamiento
  * **6.4.1** Catálogo de datos
  * **6.4.2** Compartición de datos
  * **6.4.3** Esquema
  * **6.4.4** Separación entre cómputo y almacenamiento
  * **6.4.5** Ciclo de vida del almacenamiento y retención de datos
  * **6.4.6** Almacenamiento de un solo inquilino frente a multiinquilino
* **6.5** Con quién trabajarás
* **6.6** Corrientes transversales
  * **6.6.1** Seguridad
  * **6.6.2** Gestión de datos
  * **6.6.3** DataOps
  * **6.6.4** Arquitectura de datos
  * **6.6.5** Orquestación
  * **6.6.6** Ingeniería de software
* **6.7** Conclusión
* **6.8** Recursos adicionales

### Capítulo 7: INGESTA *(pág. PDF 340)*
* **7.1** ¿Qué es la ingesta de datos?
* **7.2** Consideraciones clave de ingeniería para la fase de ingesta
  * **7.2.1** Acotado frente a no acotado
  * **7.2.2** Frecuencia
  * **7.2.3** Ingesta síncrona frente a asíncrona
  * **7.2.4** Serialización y deserialización
  * **7.2.5** Rendimiento (throughput) y escalabilidad
  * **7.2.6** Fiabilidad y durabilidad
  * **7.2.7** Carga útil (payload)
  * **7.2.8** Patrones push, pull y poll
* **7.3** Consideraciones de la ingesta por lotes
  * **7.3.1** Extracción por instantánea o diferencial
  * **7.3.2** Exportación e ingesta basadas en archivos
  * **7.3.3** ETL frente a ELT
  * **7.3.4** Inserciones, actualizaciones y tamaño de lote
  * **7.3.5** Migración de datos
* **7.4** Consideraciones de la ingesta de mensajes y streams
  * **7.4.1** Evolución del esquema
  * **7.4.2** Datos que llegan tarde
  * **7.4.3** Orden y entrega múltiple
  * **7.4.4** Reproducción (replay)
  * **7.4.5** Tiempo de vida (TTL)
  * **7.4.6** Tamaño del mensaje
  * **7.4.7** Manejo de errores y colas de mensajes fallidos (dead-letter queues)
  * **7.4.8** Consumo por pull y por push
  * **7.4.9** Ubicación
* **7.5** Maneras de ingerir datos
  * **7.5.1** Conexión directa a la base de datos
  * **7.5.2** Captura de datos de cambios (CDC)
  * **7.5.3** APIs
  * **7.5.4** Colas de mensajes y plataformas de streaming de eventos
  * **7.5.5** Conectores de datos gestionados
  * **7.5.6** Mover datos con almacenamiento de objetos
  * **7.5.7** EDI
  * **7.5.8** Bases de datos y exportación de archivos
  * **7.5.9** Problemas prácticos con formatos de archivo comunes
  * **7.5.10** Shell
  * **7.5.11** SSH
  * **7.5.12** SFTP y SCP
  * **7.5.13** Webhooks
  * **7.5.14** Interfaz web
  * **7.5.15** Web scraping
  * **7.5.16** Dispositivos de transferencia para migración de datos
  * **7.5.17** Compartición de datos
* **7.6** Con quién trabajarás
  * **7.6.1** Partes interesadas aguas arriba
  * **7.6.2** Partes interesadas aguas abajo
* **7.7** Corrientes transversales
  * **7.7.1** Seguridad
  * **7.7.2** Gestión de datos
  * **7.7.3** DataOps
  * **7.7.4** Orquestación
  * **7.7.5** Ingeniería de software
* **7.8** Conclusión
* **7.9** Recursos adicionales

### Capítulo 8: CONSULTAS, MODELADO Y TRANSFORMACIÓN *(pág. PDF 390)*
* **8.1** Consultas
  * **8.1.1** ¿Qué es una consulta?
  * **8.1.2** La vida de una consulta
  * **8.1.3** El optimizador de consultas
  * **8.1.4** Mejorar el rendimiento de las consultas
  * **8.1.5** Consultas sobre datos en streaming
* **8.2** Modelado de datos
  * **8.2.1** ¿Qué es un modelo de datos?
  * **8.2.2** Modelos de datos conceptual, lógico y físico
  * **8.2.3** Normalización
  * **8.2.4** Técnicas para modelar datos analíticos por lotes
  * **8.2.5** Modelado de datos en streaming
* **8.3** Transformaciones
  * **8.3.1** Transformaciones por lotes
  * **8.3.2** Vistas materializadas, federación y virtualización de consultas
  * **8.3.3** Transformaciones y procesamiento de streaming
* **8.4** Con quién trabajarás
  * **8.4.1** Partes interesadas aguas arriba
  * **8.4.2** Partes interesadas aguas abajo
* **8.5** Corrientes transversales
  * **8.5.1** Seguridad
  * **8.5.2** Gestión de datos
  * **8.5.3** DataOps
  * **8.5.4** Arquitectura de datos
  * **8.5.5** Orquestación
  * **8.5.6** Ingeniería de software
* **8.6** Conclusión
* **8.7** Recursos adicionales

### Capítulo 9: SERVIR DATOS PARA ANALÍTICA, MACHINE LEARNING Y ETL INVERSO *(pág. PDF 458)*
* **9.1** Consideraciones generales para servir datos
  * **9.1.1** Confianza
  * **9.1.2** ¿Cuál es el caso de uso y quién es el usuario?
  * **9.1.3** Productos de datos
  * **9.1.4** ¿Autoservicio o no?
  * **9.1.5** Definiciones y lógica de los datos
  * **9.1.6** Data Mesh
* **9.2** Analítica
  * **9.2.1** Analítica de negocio
  * **9.2.2** Analítica operativa
  * **9.2.3** Analítica embebida
* **9.3** Machine Learning
  * **9.3.1** Lo que un ingeniero de datos debería saber sobre ML
* **9.4** Maneras de servir datos para analítica y ML
  * **9.4.1** Intercambio de archivos
  * **9.4.2** Bases de datos
  * **9.4.3** Sistemas de streaming
  * **9.4.4** Federación de consultas
  * **9.4.5** Compartición de datos
  * **9.4.6** Capas semánticas y de métricas
  * **9.4.7** Servir datos en notebooks
* **9.5** ETL inverso (reverse ETL)
  * **9.5.1** Maneras de servir datos con ETL inverso
* **9.6** Con quién trabajarás
* **9.7** Corrientes transversales
  * **9.7.1** Seguridad
  * **9.7.2** Gestión de datos
  * **9.7.3** DataOps
  * **9.7.4** Arquitectura de datos
  * **9.7.5** Orquestación
  * **9.7.6** Ingeniería de software
* **9.8** Conclusión
* **9.9** Recursos adicionales

---

# PARTE III — SEGURIDAD, PRIVACIDAD Y EL FUTURO DE LA INGENIERÍA DE DATOS *(pág. PDF 498)*

### Capítulo 10: SEGURIDAD Y PRIVACIDAD *(pág. PDF 499)*
* **10.1** Personas
  * **10.1.1** El poder del pensamiento negativo
  * **10.1.2** Sé siempre paranoico
* **10.2** Procesos
  * **10.2.1** Teatro de seguridad frente a hábito de seguridad
  * **10.2.2** Seguridad activa
  * **10.2.3** El principio de mínimo privilegio
  * **10.2.4** Responsabilidad compartida en la nube
  * **10.2.5** Haz siempre copias de seguridad de tus datos
  * **10.2.6** Ejemplo de política de seguridad
* **10.3** Tecnología
  * **10.3.1** Parchear y actualizar sistemas
  * **10.3.2** Cifrado
  * **10.3.3** Registro, monitoreo y alertas
  * **10.3.4** Acceso a la red
  * **10.3.5** Seguridad para la ingeniería de datos de bajo nivel
* **10.4** Conclusión
* **10.5** Recursos adicionales

### Capítulo 11: EL FUTURO DE LA INGENIERÍA DE DATOS *(pág. PDF 513)*
* **11.1** El ciclo de vida de la ingeniería de datos no va a desaparecer
* **11.2** El declive de la complejidad y el auge de las herramientas de datos fáciles de usar
* **11.3** El sistema operativo de datos a escala de nube y una mejor interoperabilidad
* **11.4** Ingeniería de datos «empresarial» (enterprisey)
* **11.5** Los títulos y las responsabilidades irán cambiando…
* **11.6** Más allá del Modern Data Stack, hacia el Live Data Stack
  * **11.6.1** El Live Data Stack
  * **11.6.2** Pipelines de streaming y bases de datos analíticas en tiempo real
  * **11.6.3** La fusión de los datos con las aplicaciones
  * **11.6.4** La estrecha retroalimentación entre aplicaciones y ML
  * **11.6.5** La «materia oscura» de los datos y el auge de… ¡¿las hojas de cálculo?!
* **11.7** Conclusión

---

# APÉNDICES

### Apéndice A: DETALLES TÉCNICOS DE SERIALIZACIÓN Y COMPRESIÓN *(pág. PDF 529)*
* **A.1** Formatos de serialización
  * **A.1.1** Serialización por filas
  * **A.1.2** Serialización columnar
  * **A.1.3** Serialización híbrida
* **A.2** Motores de almacenamiento de bases de datos
* **A.3** Compresión: gzip, bzip2, Snappy, etc.

### Apéndice B: REDES EN LA NUBE *(pág. PDF 537)*
* **B.1** Topología de red en la nube
  * **B.1.1** Cargos por salida de datos (data egress)
  * **B.1.2** Zonas de disponibilidad
  * **B.1.3** Regiones
  * **B.1.4** Redes específicas de GCP y redundancia multirregional
  * **B.1.5** Conexiones de red directas con las nubes
* **B.2** CDN
* **B.3** El futuro de las tarifas de salida de datos

### Material final
* **C.1** Índice alfabético *(pág. PDF 542; en este PDF solo figura el título)*
* **C.2** Sobre los autores *(pág. PDF 543)*

---

## 3. Propuesta de ritmo (mía, no viene del libro)

| Parte | Capítulos | Duración sugerida | Práctica sugerida |
|---|---|---|---|
| **I. Fundamentos** | 1–4 | 6 semanas | Dibujar el ciclo de vida de los datos de una empresa conocida y justificar sus elecciones de tecnología con la lista del capítulo 4. |
| **II. Ciclo de vida en profundidad** | 5–9 | 10 semanas | Diseñar un pipeline completo (origen, almacenamiento, ingesta, transformación y entrega) y documentar cada decisión. |
| **III. Seguridad y futuro** | 10–11 | 2 semanas | Redactar una política de seguridad de datos corta aplicando el principio de mínimo privilegio. |
| **Apéndices** | A–B | 1 semana | Comparar formatos de archivo por filas y columnas con un conjunto de datos de ejemplo. |

Total aproximado: **~19 semanas** a ritmo de 5–8 h/semana. Los capítulos 5 a 9 comparten una misma estructura (con quién trabajarás y las seis corrientes transversales), lo que ayuda a la repetición y al repaso. Para un curso introductorio, las Partes I y II son el núcleo.

---

## 4. Notas de fidelidad (qué es verificado y qué es inferido)

1. **Fuente de la estructura:** este PDF trae **marcadores integrados** con las 3 partes, los 11 capítulos, los 2 apéndices y todos sus subapartados; los niveles de jerarquía vienen del archivo, no de mi inferencia. Incluí todas las secciones. No incluí los agradecimientos ni los datos de contacto del prefacio.
2. **Páginas PDF, no impresas:** las páginas indicadas son las del archivo PDF (544 en total). Es una conversión hecha con calibre a partir de un libro electrónico, y no coincide con la numeración impresa.
3. **Índice alfabético vacío:** en este PDF el índice alfabético (pág. 542) solo contiene el título «Index»; no incluye entradas.
4. **Páginas con poco texto:** 21 páginas tenían muy poco texto extraíble. Las revisé en una hoja de contacto de baja resolución: la 1 es la portada, la 2 la portadilla, las 17, 224 y 498 las portadas de las tres partes, la 278 un diagrama de las abstracciones de almacenamiento, la 10, la 429 y la 528 páginas de texto muy corto, y la 542 el título del índice. **Las páginas 236, 237, 248, 289, 290, 291, 405, 408, 411, 420 y 428 son tablas** cuyo texto se extrae como letras sueltas en vertical; en la revisión solo vi su estructura general, **no leí su contenido**. No afecta al temario, pero no sé qué filas contienen.
5. **Alcance de la lectura:** solo leí los marcadores, las páginas de créditos y las páginas con poco texto. **No leí el contenido interno de los capítulos**, por lo que este temario describe qué cubre el libro, no el detalle de cada sección.
6. **Vigencia:** es la 1.ª edición (junio de 2022). Las herramientas y conceptos de moda (por ejemplo, el *Modern Data Stack* o el *Live Data Stack* del capítulo 11) cambian rápido; verifica la vigencia antes de basar un curso en él.
7. **Derechos de autor:** la página de créditos dice «Copyright © 2022 Joseph Reis and Matthew Housley. All rights reserved.» (O'Reilly). Los títulos están redactados con mis palabras, pero si vas a **publicar** este temario o usarlo en un curso comercial, conviene que verifiques que no infrinja los términos de uso. Esto no es asesoría legal.
8. **Las duraciones, las prácticas y la relación con tu ruta de cursos** son decisiones o inferencias mías; no vienen del libro.
