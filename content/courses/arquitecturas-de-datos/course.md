---
slug: arquitecturas-de-datos
referenceFile: temario_arquitecturas_de_datos.md
title: "Arquitecturas de Datos: Data Warehouse Moderno, Data Fabric, Data Lakehouse y Data Mesh"
description: "Un recorrido avanzado por los fundamentos, conceptos comunes, arquitecturas modernas y decisiones sobre personas, procesos y tecnología."
category: Ingeniería de datos y cloud
categorySlug: ingenieria-datos-cloud
level: Avanzado
duration: "≈12 semanas · 5–8 h/semana"
order: 5
accent: green
icon: data
technologyIcons:
  - name: Arquitectura de datos
    file: data-architecture
    extension: png
parts:
  - title: "Parte I · Fundamentos"
    duration: 2 semanas
    practice: Ubicar la madurez de datos de una organización conocida y simular una ADS con un caso ficticio.
  - title: "Parte II · Conceptos comunes"
    duration: 4 semanas
    practice: Diseñar un modelo dimensional sencillo y decidir ETL vs. ELT y lotes vs. tiempo real para un caso.
  - title: "Parte III · Arquitecturas"
    duration: 4 semanas
    practice: Comparar las cuatro arquitecturas en una tabla de pros y contras y elegir una para un caso de negocio.
  - title: "Parte IV · Personas y tecnología"
    duration: 2 semanas
    practice: Elaborar una lista de verificación de riesgos del proyecto a partir de las 15 trampas.
modules:
  - slug: 00-material-preliminar
    order: 0
    part: Material preliminar
    title: Material preliminar
    summary: Incluye el prólogo y el prefacio enumerados en la referencia.
    topics:
      - "Prólogo: por qué la arquitectura de datos importa para la adaptabilidad y el orden de los equipos"
      - "Prefacio: propósito del libro, público objetivo, enfoque neutral respecto a proveedores y cómo leerlo según tu experiencia"
  - slug: 01-big-data
    order: 1
    part: "Parte I · Fundamentos"
    title: Big Data
    summary: Introduce big data, la madurez de datos de una organización y la analítica de autoservicio.
    topics:
      - "1.1 Qué es big data y cómo puede ayudar a una organización"
      - "1.2 Madurez de los datos"
      - "1.2.1 Etapa 1: reactiva"
      - "1.2.2 Etapa 2: informativa"
      - "1.2.3 Etapa 3: predictiva"
      - "1.2.4 Etapa 4: transformadora"
      - "1.3 Business Intelligence de autoservicio"
      - "1.4 Resumen"
  - slug: 02-tipos-arquitecturas-datos
    order: 2
    part: "Parte I · Fundamentos"
    title: Tipos de arquitecturas de datos
    summary: Recorre la evolución y los principales tipos de arquitecturas de datos.
    topics:
      - "2.1 Evolución de las arquitecturas de datos"
      - "2.2 Data warehouse relacional"
      - "2.3 Data lake"
      - "2.4 Data warehouse moderno"
      - "2.5 Data fabric"
      - "2.6 Data lakehouse"
      - "2.7 Data mesh"
      - "2.8 Resumen"
  - slug: 03-sesion-diseno-arquitectura
    order: 3
    part: "Parte I · Fundamentos"
    title: La sesión de diseño de arquitectura (ADS)
    summary: Describe la preparación, conducción y seguimiento de una sesión de diseño de arquitectura.
    topics:
      - "3.1 Qué es una ADS"
      - "3.2 Por qué realizarla"
      - "3.3 Antes de la sesión"
      - "3.3.1 Preparación"
      - "3.3.2 Invitación de participantes"
      - "3.4 Durante la sesión"
      - "3.4.1 Presentaciones"
      - "3.4.2 Descubrimiento"
      - "3.4.3 Trabajo en pizarra (whiteboarding)"
      - "3.5 Después de la sesión"
      - "3.6 Consejos para conducir una ADS"
      - "3.7 Resumen"
  - slug: 04-data-warehouse-relacional
    order: 4
    part: "Parte II · Conceptos comunes"
    title: El data warehouse relacional
    summary: Examina qué es un data warehouse relacional, sus usos, desventajas y formas de poblarlo.
    topics:
      - "4.1 Qué es un data warehouse relacional"
      - "4.2 Qué no es un data warehouse"
      - "4.3 El enfoque descendente (top-down)"
      - "4.4 Por qué usar un data warehouse relacional"
      - "4.5 Desventajas de usarlo"
      - "4.6 Cómo poblar un data warehouse"
      - "4.6.1 Con qué frecuencia extraer los datos"
      - "4.6.2 Métodos de extracción"
      - "4.6.3 Cómo detectar qué cambió desde la última extracción"
      - "4.7 La muerte del data warehouse relacional está muy exagerada"
      - "4.8 Resumen"
  - slug: 05-data-lake
    order: 5
    part: "Parte II · Conceptos comunes"
    title: Data lake
    summary: Presenta el enfoque de data lake, sus motivaciones y buenas prácticas de diseño.
    topics:
      - "5.1 Qué es un data lake"
      - "5.2 Por qué usar un data lake"
      - "5.3 El enfoque ascendente (bottom-up)"
      - "5.4 Buenas prácticas de diseño de un data lake"
      - "5.5 Múltiples data lakes"
      - "5.5.1 Ventajas"
      - "5.5.2 Desventajas"
      - "5.6 Resumen"
  - slug: 06-soluciones-procesos-almacenamiento
    order: 6
    part: "Parte II · Conceptos comunes"
    title: Soluciones y procesos de almacenamiento de datos
    summary: Revisa soluciones de almacenamiento y procesos como MDM, virtualización y catálogos de datos.
    topics:
      - "6.1 Soluciones de almacenamiento"
      - "6.1.1 Data marts"
      - "6.1.2 Operational data stores (ODS)"
      - "6.1.3 Data hubs"
      - "6.2 Procesos de datos"
      - "6.2.1 Master Data Management (MDM)"
      - "6.2.2 Virtualización y federación de datos"
      - "6.2.3 Catálogos de datos"
      - "6.2.4 Marketplaces de datos"
      - "6.3 Resumen"
  - slug: 07-enfoques-diseno
    order: 7
    part: "Parte II · Conceptos comunes"
    title: Enfoques de diseño
    summary: Contrasta cargas transaccionales y analíticas, procesamiento paralelo y arquitecturas Lambda y Kappa.
    topics:
      - "7.1 Procesamiento transaccional (OLTP) vs. analítico (OLAP)"
      - "7.2 Datos operacionales y datos analíticos"
      - "7.3 Multiprocesamiento simétrico (SMP) y masivamente paralelo (MPP)"
      - "7.4 Arquitectura Lambda"
      - "7.5 Arquitectura Kappa"
      - "7.6 Persistencia políglota y almacenes de datos políglotas"
      - "7.7 Resumen"
  - slug: 08-enfoques-modelado-datos
    order: 8
    part: "Parte II · Conceptos comunes"
    title: Enfoques de modelado de datos
    summary: Presenta modelado relacional, dimensional y otros enfoques, junto a las metodologías de Inmon y Kimball.
    topics:
      - "8.1 Modelado relacional"
      - "8.1.1 Claves"
      - "8.1.2 Diagramas entidad-relación"
      - "8.1.3 Reglas y formas de normalización"
      - "8.1.4 Seguimiento de cambios"
      - "8.2 Modelado dimensional"
      - "8.2.1 Hechos, dimensiones y claves"
      - "8.2.2 Seguimiento de cambios"
      - "8.2.3 Desnormalización"
      - "8.3 Common Data Model"
      - "8.4 Data Vault"
      - "8.5 Las metodologías de Kimball e Inmon"
      - "8.5.1 Metodología descendente de Inmon"
      - "8.5.2 Metodología ascendente de Kimball"
      - "8.5.3 Cómo elegir una metodología"
      - "8.5.4 Modelos híbridos"
      - "8.6 Mitos sobre las metodologías"
      - "8.7 Resumen"
  - slug: 09-enfoques-ingesta-datos
    order: 9
    part: "Parte II · Conceptos comunes"
    title: Enfoques de ingesta de datos
    summary: Compara enfoques de ingesta, procesamiento por lotes y en tiempo real, e introduce el gobierno de datos.
    topics:
      - "9.1 ETL vs. ELT"
      - "9.2 Reverse ETL"
      - "9.3 Procesamiento por lotes vs. en tiempo real"
      - "9.3.1 Pros y contras del procesamiento por lotes"
      - "9.3.2 Pros y contras del procesamiento en tiempo real"
      - "9.4 Gobierno de datos"
      - "9.5 Resumen"
  - slug: 10-data-warehouse-moderno
    order: 10
    part: "Parte III · Arquitecturas"
    title: El data warehouse moderno (MDW)
    summary: Explora la arquitectura del MDW, cómo combina data lakes y data warehouses relacionales y sus etapas de adopción.
    topics:
      - "10.1 La arquitectura del MDW"
      - "10.2 Pros y contras del MDW"
      - "10.3 Combinar el data warehouse relacional y el data lake"
      - "10.3.1 Aporte del data lake"
      - "10.3.2 Aporte del data warehouse relacional"
      - "10.4 Peldaños hacia el MDW"
      - "10.4.1 Ampliación del EDW (EDW augmentation)"
      - "10.4.2 Data lake temporal junto al EDW"
      - "10.4.3 Todo en uno"
      - "10.5 Caso de estudio: giro estratégico de una empresa hacia un MDW (Wilson & Gunkerk)"
      - "10.5.1 Reto"
      - "10.5.2 Solución"
      - "10.5.3 Resultado"
      - "10.6 Resumen"
  - slug: 11-data-fabric
    order: 11
    part: "Parte III · Arquitecturas"
    title: Data fabric
    summary: Recorre los componentes de una arquitectura data fabric, sus motivaciones y posibles desventajas.
    topics:
      - "11.1 La arquitectura de data fabric"
      - "11.1.1 Políticas de acceso a datos"
      - "11.1.2 Catálogo de metadatos"
      - "11.1.3 Master Data Management"
      - "11.1.4 Virtualización de datos"
      - "11.1.5 Procesamiento en tiempo real"
      - "11.1.6 APIs"
      - "11.1.7 Servicios"
      - "11.1.8 Productos"
      - "11.2 Por qué pasar de un MDW a un data fabric"
      - "11.3 Posibles desventajas"
      - "11.4 Resumen"
  - slug: 12-data-lakehouse
    order: 12
    part: "Parte III · Arquitecturas"
    title: Data lakehouse
    summary: Presenta Delta Lake, el rendimiento y la arquitectura data lakehouse, incluidas alternativas de servicio relacional.
    topics:
      - "12.1 Características de Delta Lake"
      - "12.2 Mejoras de rendimiento"
      - "12.3 La arquitectura del data lakehouse"
      - "12.4 ¿Y si se omite el data warehouse relacional?"
      - "12.5 Capa de servicio relacional"
      - "12.6 Resumen"
  - slug: 13-fundamentos-data-mesh
    order: 13
    part: "Parte III · Arquitecturas"
    title: Fundamentos de data mesh
    summary: Explica data mesh como arquitectura descentralizada, sus principios, topologías y casos de uso.
    topics:
      - "13.1 Una arquitectura de datos descentralizada"
      - "13.2 El bombo publicitario alrededor del data mesh"
      - "13.3 Los cuatro principios de Dehghani"
      - "13.3.1 Principio 1: propiedad por dominio"
      - "13.3.2 Principio 2: los datos como producto"
      - "13.3.3 Principio 3: infraestructura de datos de autoservicio como plataforma"
      - "13.3.4 Principio 4: gobierno computacional federado"
      - "13.4 El data mesh «puro»"
      - "13.5 Dominios de datos"
      - "13.6 Arquitectura lógica del data mesh"
      - "13.7 Distintas topologías"
      - "13.8 Data mesh vs. data fabric"
      - "13.9 Casos de uso"
      - "13.10 Resumen"
  - slug: 14-adoptar-data-mesh
    order: 14
    part: "Parte III · Arquitecturas"
    title: ¿Deberías adoptar data mesh? Mitos, dudas y futuro
    summary: Examina mitos, preocupaciones y criterios organizacionales para valorar la adopción de data mesh.
    topics:
      - "14.1 Mitos"
      - "14.1.1 Es una solución mágica que resuelve rápido todos los retos de datos"
      - "14.1.2 Reemplazará tu data lake y tu data warehouse"
      - "14.1.3 Los proyectos de data warehouse fracasan y el data mesh lo arregla"
      - "14.1.4 Implementarlo significa descentralizar absolutamente todo"
      - "14.1.5 Se puede crear un data mesh con virtualización de datos"
      - "14.2 Preocupaciones"
      - "14.2.1 Cuestiones filosóficas y conceptuales"
      - "14.2.2 Combinar datos en un entorno descentralizado"
      - "14.2.3 Otros problemas de la descentralización"
      - "14.2.4 Complejidad"
      - "14.2.5 Duplicación"
      - "14.2.6 Factibilidad"
      - "14.2.7 Personas"
      - "14.2.8 Barreras a nivel de dominio"
      - "14.3 Evaluación organizacional: ¿conviene adoptar un data mesh?"
      - "14.4 Recomendaciones para implementar un data mesh con éxito"
      - "14.5 El futuro del data mesh"
      - "14.6 Visión de conjunto: entender las arquitecturas y sus aplicaciones"
      - "14.7 Resumen"
  - slug: 15-personas-procesos
    order: 15
    part: "Parte IV · Personas y tecnología"
    title: Personas y procesos
    summary: Revisa roles de equipo, trampas habituales de los proyectos de datos y recomendaciones para el éxito.
    topics:
      - "15.1 Organización del equipo: roles y responsabilidades"
      - "15.1.1 Roles para MDW, data fabric o data lakehouse"
      - "15.1.2 Roles para data mesh"
      - "15.2 Por qué fallan los proyectos: trampas y cómo prevenirlas"
      - "15.2.1 Dejar que los ejecutivos crean que el BI es «fácil»"
      - "15.2.2 Usar las tecnologías equivocadas"
      - "15.2.3 Recopilar demasiados requisitos de negocio"
      - "15.2.4 Recopilar muy pocos requisitos de negocio"
      - "15.2.5 Presentar reportes sin validar antes su contenido"
      - "15.2.6 Contratar una consultora sin experiencia"
      - "15.2.7 Contratar una consultora que subcontrata el desarrollo en el extranjero"
      - "15.2.8 Ceder la titularidad del proyecto a los consultores"
      - "15.2.9 No transferir el conocimiento de vuelta a la organización"
      - "15.2.10 Recortar el presupuesto a mitad del proyecto"
      - "15.2.11 Partir de una fecha final y planificar hacia atrás"
      - "15.2.12 Estructurar el data warehouse según los datos de origen y no según las necesidades del negocio"
      - "15.2.13 Entregar a los usuarios una solución lenta o con otros problemas de rendimiento"
      - "15.2.14 Sobrediseñar (o subdiseñar) la arquitectura de datos"
      - "15.2.15 Mala comunicación entre TI y los dominios de negocio"
      - "15.3 Consejos para el éxito"
      - "15.3.1 No escatimar en la inversión"
      - "15.3.2 Involucrar a los usuarios, mostrarles resultados y entusiasmarlos"
      - "15.3.3 Aportar valor a los nuevos reportes y dashboards"
      - "15.3.4 Pedir a los usuarios finales que construyan un prototipo"
      - "15.3.5 Encontrar un campeón o patrocinador del proyecto"
      - "15.3.6 Hacer un plan de proyecto que apunte a un 80 % de eficiencia"
      - "15.4 Resumen"
  - slug: 16-tecnologias
    order: 16
    part: "Parte IV · Personas y tecnología"
    title: Tecnologías
    summary: Compara opciones de plataforma, servicios cloud y frameworks de software para arquitecturas de datos.
    topics:
      - "16.1 Elegir una plataforma"
      - "16.1.1 Soluciones de código abierto"
      - "16.1.2 Soluciones on-premises"
      - "16.1.3 Soluciones de proveedores de nube"
      - "16.2 Modelos de servicio en la nube"
      - "16.2.1 Principales proveedores de nube"
      - "16.2.2 Soluciones multi-cloud"
      - "16.3 Frameworks de software"
      - "16.3.1 Hadoop"
      - "16.3.2 Databricks"
      - "16.3.3 Snowflake"
      - "16.4 Resumen"
---

El material preliminar incluye un prólogo sobre la importancia de la arquitectura de datos para la adaptabilidad y el orden de los equipos, y un prefacio sobre el propósito, el público y el uso del libro.

La ruta sigue los 16 capítulos del temario de referencia en cuatro partes. Se basa en el índice de *Deciphering Data Architectures*, de James Serra (O'Reilly, 2024): detalla los temas de cada capítulo, pero no sustituye su contenido. La propuesta de ritmo es de unas 12 semanas a 5–8 horas por semana.