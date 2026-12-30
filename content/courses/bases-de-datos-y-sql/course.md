---
slug: bases-de-datos-y-sql
referenceFile: temario_completo_de_base_de_datos_i_y_sql.md
title: "Bases de datos y SQL: fundamentos y práctica"
description: "Un recorrido desde los conceptos y el modelado relacional hasta SQL avanzado, NoSQL, transacciones y rendimiento."
category: Datos
categorySlug: datos
level: Inicial a avanzado
duration: "≈31–32 semanas · 14 unidades"
order: 2
accent: green
icon: data
technologyIcons:
  - name: SQL
    file: sql
    extension: png
modules:
  - slug: 01-conceptos-de-bases-de-datos
    order: 1
    part: Fundamentos y diseño
    title: Conceptos sobre bases de datos
    summary: Distingue el enfoque de bases de datos y reconoce sus conceptos, componentes y usuarios.
    duration: 2 semanas
    topics:
      - "Enfoques para el tratamiento de datos e información"
      - "DBMS, esquemas, instancias, modelos y arquitectura cliente/servidor"
      - "Usuarios y componentes del entorno de bases de datos"
  - slug: 02-desarrollo-de-bases-de-datos
    order: 2
    part: Fundamentos y diseño
    title: Fases de desarrollo y construcción de bases de datos
    summary: Recorre el ciclo de vida de desarrollo y las técnicas para determinar hechos.
    duration: 2 semanas
    topics:
      - "Ciclo de vida y etapas de desarrollo de un sistema de bases de datos"
      - "Técnicas de determinación de hechos"
      - "Definiciones, descripciones y ejemplos incluidos en la unidad"
  - slug: 03-modelado-conceptual
    order: 3
    part: Fundamentos y diseño
    title: Modelado conceptual de bases de datos
    summary: Representa entidades, relaciones, atributos y restricciones mediante el modelo entidad-relación.
    duration: 3 semanas
    topics:
      - "Entidades fuertes, débiles y asociativas"
      - "Relaciones, grado, atributos y cardinalidad"
      - "Participación, especialización, generalización y ejemplos"
  - slug: 04-modelo-relacional
    order: 4
    part: Fundamentos y diseño
    title: Fundamentos del modelo relacional
    summary: Estudia la estructura relacional y las restricciones que preservan la integridad de los datos.
    duration: 4 semanas
    topics:
      - "Relaciones y conceptos del modelo relacional"
      - "Restricciones de integridad"
      - "Operaciones y prácticas indicadas en la unidad fuente"
  - slug: 05-normalizacion
    order: 5
    part: Fundamentos y diseño
    title: Normalización
    summary: Analiza dependencias funcionales y normaliza relaciones según la ruta de referencia.
    duration: 2 semanas
    topics:
      - "Justificación y objetivos de normalizar"
      - "Dependencias funcionales"
      - "Formas normales y prácticas de normalización de la fuente"
  - slug: 06-bases-de-datos-nosql
    order: 6
    part: Sistemas de bases de datos
    title: Sistemas de bases de datos NoSQL
    summary: Introduce los sistemas no relacionales, sus características, categorías y opciones de implementación.
    duration: 2 semanas
    topics:
      - "Conceptos y características de NoSQL"
      - "Tipos de sistemas no relacionales incluidos en la unidad"
      - "Software e implementación para bases de datos NoSQL"
  - slug: 07-fundamentos-sql
    order: 7
    part: SQL y consultas
    title: Lenguaje estructurado de consulta (SQL)
    summary: Presenta el entorno gestor y las instrucciones SQL de definición y manipulación de datos.
    duration: 2 semanas
    topics:
      - "Entorno de trabajo del gestor de bases de datos"
      - "Creación de usuarios y bases de datos"
      - "Consultas, inserciones, actualizaciones y eliminación de datos"
  - slug: 08-restricciones-e-integridad
    order: 8
    part: SQL y consultas
    title: Restricciones e integridad declarativa
    summary: Define restricciones de columna y tabla y reglas de integridad referencial.
    duration: 1–2 semanas
    topics:
      - "Claves y restricciones de datos"
      - "Integridad referencial y consistencia"
      - "Acciones `ON DELETE` y `ON UPDATE`"
  - slug: 09-consultas-multitabla-y-subconsultas
    order: 9
    part: SQL y consultas
    title: Conjuntos, consultas multitabla y subconsultas
    summary: Aplica teoría de conjuntos, combinaciones entre tablas y subconsultas.
    duration: 2–3 semanas
    topics:
      - "Teoría de conjuntos y diagramas de Venn"
      - "Consultas `JOIN` y combinaciones multitabla"
      - "Subconsultas, incluidas las correlacionadas"
  - slug: 10-funciones-sql-y-expresiones-condicionales
    order: 10
    part: SQL y consultas
    title: Funciones integradas y expresiones condicionales
    summary: Agrupa funciones de cadena, agregación y expresiones condicionales de SQL.
    duration: 2 semanas
    topics:
      - "Funciones de texto"
      - "Funciones agregadas"
      - "Expresiones condicionales y manejo de valores nulos"
  - slug: 11-indices-y-transacciones
    order: 11
    part: Administración y optimización
    title: Indexación y control transaccional
    summary: Revisa la administración de índices, las transacciones y sus niveles de aislamiento.
    duration: 2 semanas
    topics:
      - "Creación, mantenimiento y reconstrucción de índices"
      - "Control transaccional"
      - "Niveles de aislamiento y fenómenos asociados"
  - slug: 12-seguridad-permisos-y-programabilidad
    order: 12
    part: Administración y optimización
    title: Seguridad, permisos y programabilidad
    summary: Trata permisos y objetos programables del gestor de bases de datos.
    duration: 2 semanas
    topics:
      - "Integridad y seguridad de datos"
      - "Permisos `GRANT` y `REVOKE`"
      - "Procedimientos almacenados, funciones y manejo de errores"
  - slug: 13-optimizacion-y-rendimiento
    order: 13
    part: Administración y optimización
    title: Optimización y análisis de rendimiento
    summary: Interpreta consultas y planes para localizar cuellos de botella y oportunidades de optimización.
    duration: 2 semanas
    topics:
      - "Planes de ejecución, rendimiento e I/O"
      - "Técnicas de análisis y optimización de consultas"
      - "Proyección selectiva y otras estrategias indicadas en la fuente"
  - slug: 14-sql-avanzado
    order: 14
    part: Administración y optimización
    title: SQL avanzado
    summary: Cierra el índice con funciones y técnicas avanzadas de SQL.
    duration: 2–3 semanas
    topics:
      - "Funciones de ventana"
      - "Técnicas avanzadas de consulta de la unidad"
      - "Temas complementarios incluidos en la expansión de referencia"
---

Este índice sigue las 14 unidades de `temario_completo_de_base_de_datos_i_y_sql.md`, que combina el temario Base de Datos I (UTP, código 8398) con una expansión basada en roadmap.sh. La fuente incluye una unidad de NoSQL dentro de la ruta general; no es un curso NoSQL independiente. Verifica atribuciones, permisos y diferencias entre gestores antes de preparar o publicar lecciones.