# Temario Completo: Arquitecturas de Datos (Data Warehouse Moderno, Data Fabric, Data Lakehouse y Data Mesh)

> **Fuente:** *Deciphering Data Architectures* (James Serra, O'Reilly, 2024), 278 páginas en el PDF. El temario sigue el índice del libro, con títulos redactados en español con mis propias palabras; los términos técnicos estándar (*data lake*, *lakehouse*, *data mesh*, *ETL*, etc.) se mantienen en inglés porque así se usan en la industria.
>
> **Pág.** indica la página impresa del libro donde empieza cada capítulo (no la del PDF).
>
> **Relación con tu roadmap DA+BI:** este temario profundiza los módulos **14 (modelado de datos para BI), 15 (arquitecturas de datos y nube) y 16 (ETL y pipelines)**. Se puede dictar como curso avanzado posterior o como lectura guiada de esos módulos.

---

## 1. Mapa de Ruta (Diagrama en Texto Plano)

```text
[ARQUITECTURAS DE DATOS — de los conceptos a la decisión]
        │
        ▼
╔═ PARTE I · FUNDAMENTOS ═╗
  [Cap. 1  Big Data y madurez de datos]
        ▼
  [Cap. 2  Panorama de las arquitecturas]
        ▼
  [Cap. 3  La sesión de diseño de arquitectura (ADS)]
╚═════════════════════════╝
        │
        ▼
╔═ PARTE II · CONCEPTOS COMUNES ═╗
  [Cap. 4  Data warehouse relacional]
        ▼
  [Cap. 5  Data lake]
        ▼
  [Cap. 6  Soluciones y procesos de almacenamiento]
        ▼
  [Cap. 7  Enfoques de diseño]
        ▼
  [Cap. 8  Enfoques de modelado]
        ▼
  [Cap. 9  Enfoques de ingesta]
╚════════════════════════════════╝
        │
        ▼
╔═ PARTE III · LAS ARQUITECTURAS ═╗
  [Cap. 10 Data warehouse moderno (MDW)]
        ▼
  [Cap. 11 Data fabric]
        ▼
  [Cap. 12 Data lakehouse]
        ▼
  [Cap. 13 Fundamentos de data mesh]
        ▼
  [Cap. 14 ¿Adoptar data mesh? Mitos, dudas y futuro]
╚═════════════════════════════════╝
        │
        ▼
╔═ PARTE IV · PERSONAS, PROCESOS Y TECNOLOGÍA ═╗
  [Cap. 15 Personas y procesos]
        ▼
  [Cap. 16 Tecnologías]
╚══════════════════════════════════════════════╝
```

---

## 2. Índice Decimal Completo

### Material preliminar
* **0.1** Prólogo: por qué la arquitectura de datos importa para la adaptabilidad y el orden de los equipos
* **0.2** Prefacio: propósito del libro, público objetivo, enfoque neutral respecto a proveedores y cómo leerlo según tu experiencia

---

# PARTE I — FUNDAMENTOS

### Capítulo 1: BIG DATA *(pág. 3)*
* **1.1** Qué es big data y cómo puede ayudar a una organización
* **1.2** Madurez de los datos
  * **1.2.1** Etapa 1: reactiva
  * **1.2.2** Etapa 2: informativa
  * **1.2.3** Etapa 3: predictiva
  * **1.2.4** Etapa 4: transformadora
* **1.3** Business Intelligence de autoservicio
* **1.4** Resumen

### Capítulo 2: TIPOS DE ARQUITECTURAS DE DATOS *(pág. 13)*
* **2.1** Evolución de las arquitecturas de datos
* **2.2** Data warehouse relacional
* **2.3** Data lake
* **2.4** Data warehouse moderno
* **2.5** Data fabric
* **2.6** Data lakehouse
* **2.7** Data mesh
* **2.8** Resumen

### Capítulo 3: LA SESIÓN DE DISEÑO DE ARQUITECTURA (ADS) *(pág. 25)*
* **3.1** Qué es una ADS
* **3.2** Por qué realizarla
* **3.3** Antes de la sesión
  * **3.3.1** Preparación
  * **3.3.2** Invitación de participantes
* **3.4** Durante la sesión
  * **3.4.1** Presentaciones
  * **3.4.2** Descubrimiento
  * **3.4.3** Trabajo en pizarra (whiteboarding)
* **3.5** Después de la sesión
* **3.6** Consejos para conducir una ADS
* **3.7** Resumen

---

# PARTE II — CONCEPTOS COMUNES DE ARQUITECTURA DE DATOS

### Capítulo 4: EL DATA WAREHOUSE RELACIONAL *(pág. 43)*
* **4.1** Qué es un data warehouse relacional
* **4.2** Qué no es un data warehouse
* **4.3** El enfoque descendente (top-down)
* **4.4** Por qué usar un data warehouse relacional
* **4.5** Desventajas de usarlo
* **4.6** Cómo poblar un data warehouse
  * **4.6.1** Con qué frecuencia extraer los datos
  * **4.6.2** Métodos de extracción
  * **4.6.3** Cómo detectar qué cambió desde la última extracción
* **4.7** La muerte del data warehouse relacional está muy exagerada
* **4.8** Resumen

### Capítulo 5: DATA LAKE *(pág. 59)*
* **5.1** Qué es un data lake
* **5.2** Por qué usar un data lake
* **5.3** El enfoque ascendente (bottom-up)
* **5.4** Buenas prácticas de diseño de un data lake
* **5.5** Múltiples data lakes
  * **5.5.1** Ventajas
  * **5.5.2** Desventajas
* **5.6** Resumen

### Capítulo 6: SOLUCIONES Y PROCESOS DE ALMACENAMIENTO DE DATOS *(pág. 75)*
* **6.1** Soluciones de almacenamiento
  * **6.1.1** Data marts
  * **6.1.2** Operational data stores (ODS)
  * **6.1.3** Data hubs
* **6.2** Procesos de datos
  * **6.2.1** Master Data Management (MDM)
  * **6.2.2** Virtualización y federación de datos
  * **6.2.3** Catálogos de datos
  * **6.2.4** Marketplaces de datos
* **6.3** Resumen

### Capítulo 7: ENFOQUES DE DISEÑO *(pág. 91)*
* **7.1** Procesamiento transaccional (OLTP) vs. analítico (OLAP)
* **7.2** Datos operacionales y datos analíticos
* **7.3** Multiprocesamiento simétrico (SMP) y masivamente paralelo (MPP)
* **7.4** Arquitectura Lambda
* **7.5** Arquitectura Kappa
* **7.6** Persistencia políglota y almacenes de datos políglotas
* **7.7** Resumen

### Capítulo 8: ENFOQUES DE MODELADO DE DATOS *(pág. 103)*
* **8.1** Modelado relacional
  * **8.1.1** Claves
  * **8.1.2** Diagramas entidad-relación
  * **8.1.3** Reglas y formas de normalización
  * **8.1.4** Seguimiento de cambios
* **8.2** Modelado dimensional
  * **8.2.1** Hechos, dimensiones y claves
  * **8.2.2** Seguimiento de cambios
  * **8.2.3** Desnormalización
* **8.3** Common Data Model
* **8.4** Data Vault
* **8.5** Las metodologías de Kimball e Inmon
  * **8.5.1** Metodología descendente de Inmon
  * **8.5.2** Metodología ascendente de Kimball
  * **8.5.3** Cómo elegir una metodología
  * **8.5.4** Modelos híbridos
* **8.6** Mitos sobre las metodologías
* **8.7** Resumen

### Capítulo 9: ENFOQUES DE INGESTA DE DATOS *(pág. 125)*
* **9.1** ETL vs. ELT
* **9.2** Reverse ETL
* **9.3** Procesamiento por lotes vs. en tiempo real
  * **9.3.1** Pros y contras del procesamiento por lotes
  * **9.3.2** Pros y contras del procesamiento en tiempo real
* **9.4** Gobierno de datos
* **9.5** Resumen

---

# PARTE III — LAS ARQUITECTURAS DE DATOS

### Capítulo 10: EL DATA WAREHOUSE MODERNO (MDW) *(pág. 135)*
* **10.1** La arquitectura del MDW
* **10.2** Pros y contras del MDW
* **10.3** Combinar el data warehouse relacional y el data lake
  * **10.3.1** Aporte del data lake
  * **10.3.2** Aporte del data warehouse relacional
* **10.4** Peldaños hacia el MDW
  * **10.4.1** Ampliación del EDW (EDW augmentation)
  * **10.4.2** Data lake temporal junto al EDW
  * **10.4.3** Todo en uno
* **10.5** Caso de estudio: giro estratégico de una empresa hacia un MDW (Wilson & Gunkerk)
  * **10.5.1** Reto
  * **10.5.2** Solución
  * **10.5.3** Resultado
* **10.6** Resumen

### Capítulo 11: DATA FABRIC *(pág. 151)*
* **11.1** La arquitectura de data fabric
  * **11.1.1** Políticas de acceso a datos
  * **11.1.2** Catálogo de metadatos
  * **11.1.3** Master Data Management
  * **11.1.4** Virtualización de datos
  * **11.1.5** Procesamiento en tiempo real
  * **11.1.6** APIs
  * **11.1.7** Servicios
  * **11.1.8** Productos
* **11.2** Por qué pasar de un MDW a un data fabric
* **11.3** Posibles desventajas
* **11.4** Resumen

### Capítulo 12: DATA LAKEHOUSE *(pág. 159)*
* **12.1** Características de Delta Lake
* **12.2** Mejoras de rendimiento
* **12.3** La arquitectura del data lakehouse
* **12.4** ¿Y si se omite el data warehouse relacional?
* **12.5** Capa de servicio relacional
* **12.6** Resumen

### Capítulo 13: FUNDAMENTOS DE DATA MESH *(pág. 169)*
* **13.1** Una arquitectura de datos descentralizada
* **13.2** El bombo publicitario alrededor del data mesh
* **13.3** Los cuatro principios de Dehghani
  * **13.3.1** Principio 1: propiedad por dominio
  * **13.3.2** Principio 2: los datos como producto
  * **13.3.3** Principio 3: infraestructura de datos de autoservicio como plataforma
  * **13.3.4** Principio 4: gobierno computacional federado
* **13.4** El data mesh «puro»
* **13.5** Dominios de datos
* **13.6** Arquitectura lógica del data mesh
* **13.7** Distintas topologías
* **13.8** Data mesh vs. data fabric
* **13.9** Casos de uso
* **13.10** Resumen

### Capítulo 14: ¿DEBERÍAS ADOPTAR DATA MESH? MITOS, DUDAS Y FUTURO *(pág. 187)*
* **14.1** Mitos
  * **14.1.1** «Es una solución mágica que resuelve rápido todos los retos de datos»
  * **14.1.2** «Reemplazará tu data lake y tu data warehouse»
  * **14.1.3** «Los proyectos de data warehouse fracasan y el data mesh lo arregla»
  * **14.1.4** «Implementarlo significa descentralizar absolutamente todo»
  * **14.1.5** «Se puede crear un data mesh con virtualización de datos»
* **14.2** Preocupaciones
  * **14.2.1** Cuestiones filosóficas y conceptuales
  * **14.2.2** Combinar datos en un entorno descentralizado
  * **14.2.3** Otros problemas de la descentralización
  * **14.2.4** Complejidad
  * **14.2.5** Duplicación
  * **14.2.6** Factibilidad
  * **14.2.7** Personas
  * **14.2.8** Barreras a nivel de dominio
* **14.3** Evaluación organizacional: ¿conviene adoptar un data mesh?
* **14.4** Recomendaciones para implementar un data mesh con éxito
* **14.5** El futuro del data mesh
* **14.6** Visión de conjunto: entender las arquitecturas y sus aplicaciones
* **14.7** Resumen

---

# PARTE IV — PERSONAS, PROCESOS Y TECNOLOGÍA

### Capítulo 15: PERSONAS Y PROCESOS *(pág. 207)*
* **15.1** Organización del equipo: roles y responsabilidades
  * **15.1.1** Roles para MDW, data fabric o data lakehouse
  * **15.1.2** Roles para data mesh
* **15.2** Por qué fallan los proyectos: trampas y cómo prevenirlas
  * **15.2.1** Dejar que los ejecutivos crean que el BI es «fácil»
  * **15.2.2** Usar las tecnologías equivocadas
  * **15.2.3** Recopilar demasiados requisitos de negocio
  * **15.2.4** Recopilar muy pocos requisitos de negocio
  * **15.2.5** Presentar reportes sin validar antes su contenido
  * **15.2.6** Contratar una consultora sin experiencia
  * **15.2.7** Contratar una consultora que subcontrata el desarrollo en el extranjero
  * **15.2.8** Ceder la titularidad del proyecto a los consultores
  * **15.2.9** No transferir el conocimiento de vuelta a la organización
  * **15.2.10** Recortar el presupuesto a mitad del proyecto
  * **15.2.11** Partir de una fecha final y planificar hacia atrás
  * **15.2.12** Estructurar el data warehouse según los datos de origen y no según las necesidades del negocio
  * **15.2.13** Entregar a los usuarios una solución lenta o con otros problemas de rendimiento
  * **15.2.14** Sobrediseñar (o subdiseñar) la arquitectura de datos
  * **15.2.15** Mala comunicación entre TI y los dominios de negocio
* **15.3** Consejos para el éxito
  * **15.3.1** No escatimar en la inversión
  * **15.3.2** Involucrar a los usuarios, mostrarles resultados y entusiasmarlos
  * **15.3.3** Aportar valor a los nuevos reportes y dashboards
  * **15.3.4** Pedir a los usuarios finales que construyan un prototipo
  * **15.3.5** Encontrar un campeón o patrocinador del proyecto
  * **15.3.6** Hacer un plan de proyecto que apunte a un 80 % de eficiencia
* **15.4** Resumen

### Capítulo 16: TECNOLOGÍAS *(pág. 223)*
* **16.1** Elegir una plataforma
  * **16.1.1** Soluciones de código abierto
  * **16.1.2** Soluciones on-premises
  * **16.1.3** Soluciones de proveedores de nube
* **16.2** Modelos de servicio en la nube
  * **16.2.1** Principales proveedores de nube
  * **16.2.2** Soluciones multi-cloud
* **16.3** Frameworks de software
  * **16.3.1** Hadoop
  * **16.3.2** Databricks
  * **16.3.3** Snowflake
* **16.4** Resumen

---

## 3. Propuesta de ritmo (mía, no viene del libro)

| Parte | Capítulos | Duración sugerida | Práctica sugerida |
|---|---|---|---|
| **I. Fundamentos** | 1–3 | 2 semanas | Ubicar la madurez de datos de una organización conocida y simular una ADS con un caso ficticio. |
| **II. Conceptos comunes** | 4–9 | 4 semanas | Diseñar un modelo dimensional sencillo y decidir ETL vs. ELT y lotes vs. tiempo real para un caso. |
| **III. Arquitecturas** | 10–14 | 4 semanas | Comparar las cuatro arquitecturas en una tabla de pros y contras y elegir una para un caso de negocio. |
| **IV. Personas y tecnología** | 15–16 | 2 semanas | Elaborar una lista de verificación de riesgos del proyecto a partir de las 15 trampas. |

Total aproximado: **~12 semanas** a ritmo de 5–8 h/semana.

---

## 4. Notas de fidelidad

1. **Fuente del índice:** el temario sale del índice impreso del libro (capa de texto del PDF, páginas romanas ix–xv). Los capítulos 1 al 16 y todos sus subapartados están incluidos. No incluí el índice alfabético final (pág. 243) ni las secciones de alabanzas, derechos de autor y dedicatoria.
2. **Revisión visual de páginas con poco o nada de texto:** el PDF tiene 23 páginas con muy poco texto extraíble. De ellas revisé 21 en una hoja de contacto de baja resolución: las páginas 10, 18, 26, 28, 38, 50, 68, 84, 100, 116, 128, 150, 160, 176, 184, 212, 230, 232 y 248 se ven en blanco; la página 9 es la dedicatoria y la 179 es un diagrama de arquitectura. Las otras dos, la portada (página 1, una imagen) y la página 7 (portadilla con título), no las vi en la hoja de contacto; la portadilla sí tiene texto extraído. Por ser una revisión de baja resolución, no descarto que alguna página «en blanco» tenga un detalle muy pequeño. **No leí el contenido interno de los capítulos**, solo su índice, por lo que este temario describe qué cubre el libro, no el detalle de lo que dice cada sección.
3. **Los títulos están redactados con mis palabras en español.** Dejé como en el original el nombre del caso de estudio (*Wilson & Gunkerk*) y los términos técnicos estándar.
4. **Las duraciones y prácticas** de la sección 3 son una propuesta mía para uso docente; no vienen del libro.
