# Base de Datos I y SQL: Roadmap Completo (UTP 8398 + roadmap.sh)

> **Propósito:** Guía estructurada y autoguiada diseñada para documentación estática (**MkDocs** / **Astro**), cubriendo desde fundamentos conceptuales hasta SQL avanzado y optimización.

---

## 1. Mapa de Ruta (Diagrama en Texto Plano)

```text
[BASE DE DATOS I — Código 8398 (UTP) + Expansión roadmap.sh (Unidades VIII–XIV)]
        │
        ▼
[Unidad I: Conceptos sobre Base de Datos — 2 semanas]
        │
        ▼
[Unidad II: Fases en el Desarrollo y Construcción de una Base de Datos — 2 semanas]
        │
        ▼
[Unidad III: Modelaje Conceptual de Base de Datos — 3 semanas]
        │
        ▼
[Unidad IV: Fundamentos del Modelo Relacional (+ 4.1.4.0 Teoría Relacional) — 4 semanas]
        │
        ▼
[Unidad V: Normalización — 2 semanas]
        │
        ▼
[Unidad VI: Sistemas de Base de Datos No Relacionales — 2 semanas]
        │
        ▼
[Unidad VII: Lenguaje Estructurado de Consulta (SQL) — 2 semanas]
        │
        ▼
[Unidad VIII: Restricciones e Integridad Declarativa (DDL extendido) — 1–2 semanas]
        │
        ▼
[Unidad IX: Teoría de Conjuntos (Venn) + Consultas Multitabla y Subconsultas Avanzadas — 2–3 semanas]
        │
        ▼
[Unidad X: Funciones Integradas y Expresiones Condicionales — 2 semanas]
        │
        ▼
[Unidad XI: Indexación y Control Transaccional — 2 semanas]
        │
        ▼
[Unidad XII: Seguridad, Permisos y Programabilidad — 2 semanas]
        │
        ▼
[Unidad XIII: Optimización y Análisis de Rendimiento — 2 semanas]
        │
        ▼
[Unidad XIV: SQL Avanzado — 2–3 semanas]
```

---

## 2. Índice Decimal Completo

### Unidad I: CONCEPTOS SOBRE BASE DE DATOS *(Duración: 2 semanas)*
* **1.1** Introducción a las Base de datos
* **1.2** Enfoque tradicional VS enfoque de base de datos para el tratamiento de datos e información
  * **1.2.1** Ventajas de un ambiente de bases de datos
  * **1.2.2** Evolución de las bases de datos y nuevas tendencias
* **1.3** Conceptos básicos
  * **1.3.1** Bases de datos
  * **1.3.2** DBMS
    * **1.3.2.1** Arquitectura general
    * **1.3.2.2** Lenguaje de definición y manipulación
    * **1.3.2.3** Funciones del DBMS
    * **1.3.2.4** Interfaces, Utilitarios, herramientas de aplicación y recursos de comunicación
    * **1.3.2.5** Arquitectura Cliente/Servidor
  * **1.3.3** Esquemas, Instancias y estado de una base de datos
  * **1.3.4** Independencia Lógica y física de datos
  * **1.3.5** Modelo de datos
    * **1.3.5.1** Definición
    * **1.3.5.2** Abstracción
    * **1.3.5.3** Clasificación
* **1.4** Usuarios en un ambiente de bases de datos
* **1.5** Componentes de un ambiente de base de datos

### Unidad II: FASES EN EL DESARROLLO Y CONSTRUCCIÓN DE UNA BASE DE DATOS *(Duración: 2 semanas)*
* **2.1** Ciclo de Vida del desarrollo de sistemas de bases de datos
  * **2.1.1** Etapas en el desarrollo de un sistema de base de datos
* **2.2** Técnicas de determinación de hechos
  * **2.2.1** Introducción
  * **2.2.2** Definiciones
  * **2.2.3** Descripción de las técnicas
  * **2.2.4** Ejemplos

### Unidad III: MODELAJE CONCEPTUAL DE BASE DE DATOS *(Duración: 3 semanas)*
* **3.1** Importancia de la modelización conceptual
* **3.2** Componentes básicos de un Modelo Entidad - Relación
  * **3.2.1** Entidad
  * **3.2.2** Tipos de entidades
    * **3.1.2.1** *(sic)* Entidades Fuertes
    * **3.1.2.2** *(sic)* Entidades Débiles
    * **3.1.2.3** *(sic)* Entidades Asociativas
  * **3.2.3** Relación
  * **3.2.4** Tipos de relación
  * **3.2.5** Grado
  * **3.2.6** Atributos (simples, multivaluado, calculado/derivado, compuesto)
  * **3.2.7** Atributos de las relaciones
  * **3.2.8** Restricciones de cardinalidad y participación
    * **3.2.8.1** Restricciones estructurales (mínimo y máximo)
  * **3.2.9** Especialización / Generalización
  * **3.2.10** Ejemplos

### Unidad IV: FUNDAMENTOS DEL MODELO RELACIONAL *(Duración: 4 semanas)*
* **4.1** Definición del Modelo de Datos Relacionales
  * **4.1.1** Definición conceptos del modelo relacional (su estructura Relación)
  * **4.1.2** Restricciones de integridad del modelo
    * **4.1.2.1** Definiciones de claves o llaves
    * **4.1.2.2** Valores nulos
    * **4.1.2.3** Dominios
    * **4.1.2.4** Otros
  * **4.1.3** Conversión de un Esquema ER al modelo relacional
  * **4.1.4** Operaciones en el modelo Relacional: Álgebra Relacional
    * **4.1.4.0** Introducción preliminar a la teoría relacional (relaciones como subconjuntos del producto cartesiano, dominios, tuplas, claves candidatas/superclaves, fundamentos de Codd)
    * **4.1.4.1** Selección
    * **4.1.4.2** Proyección
    * **4.1.4.3** Unión
    * **4.1.4.4** Diferencia de Conjuntos
    * **4.1.4.5** Producto Cartesiano
    * **4.1.4.6** Renombramiento
    * **4.1.4.7** Intersección
    * **4.1.4.8** Reunión Natural
    * **4.1.4.9** División
* **4.2** Prácticas

### Unidad V: NORMALIZACIÓN *(Duración: 2 semanas)*
* **5.1** Justificación
* **5.2** Concepto de dependencias funcionales
* **5.3** Normalización
  * **5.3.1** Formas normales basadas en DFs
  * **5.3.2** Descomposición de las relaciones
  * **5.3.3** Prácticas de normalización

### Unidad VI: SISTEMAS DE BASE DE DATOS NO RELACIONALES *(Duración: 2 semanas)*
* **6.1** Introducción a los sistemas no relacionales (NoSQL)
  * **6.1.1** Características
  * **6.1.2** Ventajas de uso
  * **6.1.3** Diferencias con los tipos de base de datos relacionales
  * **6.1.4** Tipos
  * **6.1.5** Técnicas empleadas
  * **6.1.6** Software e Implementación para la BD NoSQL

### Unidad VII: LENGUAJE ESTRUCTURADO DE CONSULTA (SQL) *(Duración: 2 semanas)*
* **7.1** Introducción al entorno de trabajo del Gestor de Base de Datos
* **7.2** Instrucciones de creación de usuarios en el sistema
* **7.3** Instrucciones de manipulación de datos
  * **7.3.1** Cláusula SELECT
    * **7.3.1.1** Salida condicionada (where)
      * **7.3.1.1.1** Operadores lógicos (`and`, `or`, `not`, `between`, `in`, `exist`, `all`, `any`, `like`, otros)
      * **7.3.1.1.2** Operadores de comparación (igual a, mayor que, menor que, mayor o igual que, menor o igual que, no igual a, no es menor que, no es mayor que)
      * **7.3.1.1.3** Valores nulos
    * **7.3.1.2** Columnas Calculadas
      * **7.3.1.2.1** Concatenación de columnas
      * **7.3.1.2.2** Operaciones entre columnas
    * **7.3.1.3** Operación renombramiento
    * **7.3.1.4** Orden en la presentación de las tuplas (`order by`)
    * **7.3.1.5** Control de filas Duplicadas
    * **7.3.1.6** Funciones de Agregación y de Grupo
    * **7.3.1.7** Subconsultas anidadas
    * **7.3.1.8** Operaciones sobre conjunto
      * **7.3.1.8.1** Operación unión
      * **7.3.1.8.2** Operación intersección
* **7.4** Vistas
  * **7.4.1** Creación de Vistas
  * **7.4.2** Actualización de vistas
* **7.5** Instrucciones de definición de datos
  * **7.5.1** Creación de base de datos y tablas (comando `Create`)
  * **7.5.2** Actualización y Borrado de base de datos y tablas (comandos `Alter`, `Drop`, `Truncate`)
  * **7.5.3** Copiado y restauración de Base de datos
* **7.6** Comandos de manipulación de datos
  * **7.6.1** Inserción (`INSERT`)
  * **7.6.2** Borrado (`DELETE`)
  * **7.6.3** Actualizaciones (`UPDATE`)

### Unidad VIII: RESTRICCIONES E INTEGRIDAD DECLARATIVA (DDL EXTENDIDO) *(Duración: 1–2 semanas)*
* **8.1** Data Constraints (restricciones a nivel de tabla/columna)
  * **8.1.1** `PRIMARY KEY`
  * **8.1.2** `FOREIGN KEY`
  * **8.1.3** `UNIQUE`
  * **8.1.4** `NOT NULL`
  * **8.1.5** `CHECK`
* **8.2** Data Integrity Constraints (reglas de integridad referencial, cascadas `ON DELETE`/`ON UPDATE` y validación de consistencia)

### Unidad IX: TEORÍA DE CONJUNTOS, CONSULTAS MULTITABLA Y SUBCONSULTAS AVANZADAS *(Duración: 2–3 semanas)*
* **9.1** Preliminar conceptual: Teoría de conjuntos y diagramas de Venn (puente con `7.3.1.8` y lectura de intersección, diferencia, exclusión y producto)
* **9.2** JOIN Queries
  * **9.2.1** `INNER JOIN`
  * **9.2.2** `LEFT JOIN`
  * **9.2.3** `RIGHT JOIN`
  * **9.2.4** `FULL OUTER JOIN`
  * **9.2.5** `Self Join`
  * **9.2.6** `Cross Join`
* **9.3** Subqueries (ampliación)
  * **9.3.1** Tipos de subconsulta por forma/salida
    * **9.3.1.1** Subconsultas escalares (Scalar)
    * **9.3.1.2** Subconsultas de columna (Column)
    * **9.3.1.3** Subconsultas de fila (Row)
    * **9.3.1.4** Subconsultas de tabla (Table)
  * **9.3.2** Subconsultas correlacionadas (Correlated Subqueries)

### Unidad X: FUNCIONES INTEGRADAS Y EXPRESIONES CONDICIONALES *(Duración: 2 semanas)*
* **10.1** String Functions
  * **10.1.1** `CONCAT`
  * **10.1.2** `LENGTH`
  * **10.1.3** `SUBSTRING`
  * **10.1.4** `REPLACE`
  * **10.1.5** `UPPER`
  * **10.1.6** `LOWER`
* **10.2** Date and Time Functions
  * **10.2.1** `DATE`
  * **10.2.2** `TIME`
  * **10.2.3** `TIMESTAMP`
  * **10.2.4** `DATEPART` *(nota de dialecto: T-SQL / SQL Server)*
  * **10.2.5** `DATEADD` *(nota de dialecto: T-SQL / SQL Server)*
* **10.3** Numeric Functions
  * **10.3.1** `FLOOR`
  * **10.3.2** `ABS`
  * **10.3.3** `MOD`
  * **10.3.4** `ROUND`
  * **10.3.5** `CEILING`
* **10.4** Conditional Expressions
  * **10.4.1** `CASE`
  * **10.4.2** `NULLIF`
  * **10.4.3** `COALESCE`

### Unidad XI: INDEXACIÓN Y CONTROL TRANSACCIONAL *(Duración: 2 semanas)*
* **11.1** Indexes
  * **11.1.1** Managing Indexes (creación, mantenimiento, fragmentación/reconstrucción)
  * **11.1.2** Query Optimization vinculada a índices
* **11.2** Transactions
  * **11.2.1** Propiedades `ACID`
  * **11.2.2** `BEGIN`
  * **11.2.3** `COMMIT`
  * **11.2.4** `ROLLBACK`
  * **11.2.5** `SAVEPOINT`
* **11.3** Transaction Isolation Levels (`READ UNCOMMITTED`, `READ COMMITTED`, `REPEATABLE READ`, `SERIALIZABLE` y fenómenos asociados)

### Unidad XII: SEGURIDAD, PERMISOS Y PROGRAMABILIDAD *(Duración: 2 semanas)*
* **12.1** Data Integrity & Security
  * **12.1.1** `GRANT` y `REVOKE`
  * **12.1.2** DB Security Best Practices (mínimo privilegio, separación de roles, parametrización)
* **12.2** Stored Procedures & Functions (procedimientos almacenados, funciones escalares/de tabla, parámetros y control de errores)

### Unidad XIII: OPTIMIZACIÓN Y ANÁLISIS DE RENDIMIENTO *(Duración: 2 semanas)*
* **13.1** Performance Optimization (lectura de planes de ejecución, cuellos de botella, I/O)
* **13.2** Query Analysis Techniques / Query Optimization Techniques
  * **13.2.1** Using Indexes
  * **13.2.2** Optimizing Joins
  * **13.2.3** Reducing Subqueries
  * **13.2.4** Selective Projection

### Unidad XIV: SQL AVANZADO *(Duración: 2–3 semanas)*
* **14.1** Window Functions
  * **14.1.1** `ROW_NUMBER`
  * **14.1.2** `RANK`
  * **14.1.3** `DENSE_RANK`
  * **14.1.4** `LEAD`
  * **14.1.5** `LAG`
* **14.2** Common Table Expressions (CTEs)
* **14.3** Recursive Queries (CTEs recursivas / jerarquías)
* **14.4** Pivot / Unpivot Operations
* **14.5** Dynamic SQL

---

## 3. Análisis de Tiempos, Prácticas y Tareas

El bloque original de la UTP (Unidades I–VII) suma **17 semanas**. Al integrar las **Unidades VIII–XIV** con ritmo autoguiado (~5–8 h/semana entre lectura y práctica), la ruta completa cubre **~31–36 semanas**.

| Unidad | Duración sugerida | Práctica de laboratorio sugerida | Tarea / entregable para el alumno |
|---|---|---|---|
| **I. Conceptos sobre Base de Datos** | 2 semanas | Comparar un caso en hojas de cálculo vs. un esquema relacional básico. | Mapa conceptual de arquitectura Cliente/Servidor y roles en BD. |
| **II. Fases en el Desarrollo** | 2 semanas | Simular un levantamiento de requerimientos a partir de un problema breve. | Documento de alcance y lista de entidades detectadas. |
| **III. Modelaje Conceptual (E/R)** | 3 semanas | Diagramar entidades fuertes, débiles, asociativas, atributos y cardinalidades. | Diagrama E/R completo de un caso cotidiano (ej. biblioteca o tienda). |
| **IV. Modelo Relacional y Álgebra** | 4 semanas | Mapear el E/R a tablas y resolver consultas en álgebra relacional paso a paso. | Ejercicios escritos de selección, proyección, unión, reunión natural y división. |
| **V. Normalización** | 2 semanas | Tomar una tabla no normalizada y llevarla hasta 3FN explicando cada dependencia. | Informe de descomposición antes/después sin pérdida de información. |
| **VI. Sistemas NoSQL** | 2 semanas | Contrastar un mismo modelo en tablas relacionales vs. documentos JSON / clave-valor. | Cuadro comparativo de cuándo elegir SQL vs. NoSQL. |
| **VII. SQL Base (DML/DDL/Vistas)** | 2 semanas | Crear tablas, insertar datos, usar `SELECT`/`WHERE`/`GROUP BY`/vistas y `UPDATE`/`DELETE`. | Script SQL ejecutable con comentarios explicativos de cada sentencia. |
| **VIII. Restricciones e integridad** | 1–2 semanas | Diseñar esquema DDL con `PK`, `FK`, `UNIQUE`, `CHECK`, `NOT NULL` y probar rechazos por violación de reglas. | Script de creación + caso de prueba documentado de inserciones válidas e inválidas. |
| **IX. Conjuntos, JOINs y subconsultas** | 2–3 semanas | Mapear consultas a diagramas de Venn; resolver el mismo reporte con `JOIN`s y con subconsultas escalares, de columna, de fila y de tabla. | Cuaderno de 15 consultas comparativas (incluyendo `LEFT`/`FULL OUTER`, `Self` y `Cross`). |
| **X. Funciones y condicionales** | 2 semanas | Limpiar y normalizar textos, fechas y nulos en consultas (`COALESCE`, `NULLIF`, `CASE`) anotando diferencias de dialecto. | Pipeline de consultas de reporte + tabla de equivalencias entre motores. |
| **XI. Índices y transacciones** | 2 semanas | Simular fallos a mitad de lote con `BEGIN`/`SAVEPOINT`/`ROLLBACK` y comparar lecturas bajo distintos niveles de aislamiento. | Bitácora de pruebas transaccionales + antes/después de crear un índice. |
| **XII. Seguridad y programabilidad** | 2 semanas | Configurar roles con `GRANT`/`REVOKE` y encapsular validaciones/consultas en procedimientos y funciones. | Matriz de permisos por rol + script de objetos programables. |
| **XIII. Optimización y rendimiento** | 2 semanas | Inspeccionar planes de ejecución y reescribir consultas con proyección selectiva, mejores `JOIN`s y eliminación de subconsultas redundantes. | Informe de tuning (métrica base vs. optimizada y justificación). |
| **XIV. SQL avanzado** | 2–3 semanas | Calcular rankings, acumulados y diferencias temporales con `OVER`/`PARTITION BY`, jerarquías recursivas y `PIVOT`/`UNPIVOT`. | Proyecto final analítico (reporte ejecutivo + consultas documentadas). |

---

## 4. Propuesta de Evaluación Sin Backend (Costo $0 en Web Estática)

Para que tu audiencia **no se sienta sola** y pueda practicar tipo *W3Schools* sin que tengas que pagar servidores, montar un CRUD ni mantener APIs de IA, puedes resolver todo en el navegador del usuario (**100% estático**):

1. **Quizzes interactivos con puntuación en el cliente (JS/JSON):**
   * En **Astro** (o con un pequeño script en **MkDocs**), guardas las preguntas, opciones, respuestas correctas y explicaciones en un archivo `.json`.
   * El navegador calcula el puntaje al instante y muestra *por qué* cada opción es correcta o incorrecta (retroalimentación inmediata).
   * Puedes usar `localStorage` para que el alumno vea su progreso y su puntaje guardado aunque cierre la pestaña.
2. **Laboratorio SQL real en el navegador (sin servidor):**
   * Integra **SQL.js** (SQLite compilado a WebAssembly) o **DuckDB-Wasm** directamente en una página estática.
   * El usuario escribe su consulta, la ejecuta en su propia memoria y comparas el resultado con la salida esperada para darle un *"¡Correcto!"* o una pista.
3. **Autoevaluación guiada con bloques desplegables:**
   * Usa `<details><summary>Ver solución y explicación</summary>...</details>` en Markdown (en MkDocs también funcionan los *admonitions* colapsables `??? tip`) debajo de cada laboratorio.
4. **Rúbricas y checklist descargables para proyectos:**
   * Para las unidades de diseño (E/R, Normalización, Tuning y Proyecto Final), incluye una **lista de verificación (rubric)** para que el estudiante valide su propio entregable.
5. **Comunidad opcional a costo $0:**
   * Puedes incrustar **Giscus** (comentarios basados en *GitHub Discussions*) al final de cada lección para que los alumnos compartan sus consultas, dudas y capturas sin que tú mantengas una base de datos.