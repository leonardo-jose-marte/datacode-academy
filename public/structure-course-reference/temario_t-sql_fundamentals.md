# T-SQL Fundamentals, 4th Edition (Itzik Ben-Gan): Roadmap Completo

> **Fuente:** Itzik Ben-Gan, *T-SQL Fundamentals*, 4.ª edición, © 2023, publicado con autorización de Microsoft Corporation por Pearson Education, ISBN 978-0-13-810210-4. El índice sigue los marcadores del PDF, cotejados con su tabla de contenidos, con los títulos originales en inglés.
>
> **Propósito:** Guía estructurada y autoguiada para documentación estática (**MkDocs** / **Astro**).

---

## 1. Mapa de Ruta (Diagrama en Texto Plano)

```text
[T-SQL Fundamentals]
        │
        ▼
[Unidad I: Background to T-SQL querying and programming — 1 semana]
        │
        ▼
[Unidad II: Single-table queries — 3 semanas]
        │
        ▼
[Unidad III: Joins — 2 semanas]
        │
        ▼
[Unidad IV: Subqueries — 1 semana]
        │
        ▼
[Unidad V: Table expressions — 2 semanas]
        │
        ▼
[Unidad VI: Set operators — 1 semana]
        │
        ▼
[Unidad VII: T-SQL for data analysis — 3 semanas]
        │
        ▼
[Unidad VIII: Data modification — 2 semanas]
        │
        ▼
[Unidad IX: Temporal tables — 1 semana]
        │
        ▼
[Unidad X: Transactions and concurrency — 2 semanas]
        │
        ▼
[Unidad XI: SQL Graph — 3 semanas]
        │
        ▼
[Unidad XII: Programmable objects — 2 semanas]
```

---

## 2. Índice Decimal Completo

### Acknowledgments

### About the Author

### Introduction

### Unidad I: BACKGROUND TO T-SQL QUERYING AND PROGRAMMING *(Duración: 1 semana)*
* **1.1** Theoretical background
  * **1.1.1** SQL
  * **1.1.2** Set theory
  * **1.1.3** Predicate logic
  * **1.1.4** The relational model
  * **1.1.5** Types of database workloads
* **1.2** SQL Server architecture
  * **1.2.1** On-premises and cloud RDBMS flavors
  * **1.2.2** SQL Server instances
  * **1.2.3** Databases
  * **1.2.4** Schemas and objects
* **1.3** Creating tables and defining data integrity
  * **1.3.1** Creating tables
  * **1.3.2** Defining data integrity
* **1.4** Conclusion

### Unidad II: SINGLE-TABLE QUERIES *(Duración: 3 semanas)*
* **2.1** Elements of the SELECT statement
  * **2.1.1** The FROM clause
  * **2.1.2** The WHERE clause
  * **2.1.3** The GROUP BY clause
  * **2.1.4** The HAVING clause
  * **2.1.5** The SELECT clause
  * **2.1.6** The ORDER BY clause
  * **2.1.7** The TOP and OFFSET-FETCH filters
  * **2.1.8** A quick look at window functions
* **2.2** Predicates and operators
* **2.3** CASE expressions
* **2.4** NULLs
* **2.5** The GREATEST and LEAST functions
* **2.6** All-at-once operations
* **2.7** Working with character data
  * **2.7.1** Data types
  * **2.7.2** Collation
  * **2.7.3** Operators and functions
  * **2.7.4** The LIKE predicate
* **2.8** Working with date and time data
  * **2.8.1** Date and time data types
  * **2.8.2** Literals
  * **2.8.3** Working with date and time separately
  * **2.8.4** Filtering date ranges
  * **2.8.5** Date and time functions
* **2.9** Querying metadata
  * **2.9.1** Catalog views
  * **2.9.2** Information schema views
  * **2.9.3** System stored procedures and functions
* **2.10** Conclusion
* **2.11** Exercises
  * **2.11.1** Exercise 1
  * **2.11.2** Exercise 2
  * **2.11.3** Exercise 3
  * **2.11.4** Exercise 4
  * **2.11.5** Exercise 5
  * **2.11.6** Exercise 6
  * **2.11.7** Exercise 7
  * **2.11.8** Exercise 8
  * **2.11.9** Exercise 9
  * **2.11.10** Exercise 10
* **2.12** Solutions
  * **2.12.1** Exercise 1
  * **2.12.2** Exercise 2
  * **2.12.3** Exercise 3
  * **2.12.4** Exercise 4
  * **2.12.5** Exercise 5
  * **2.12.6** Exercise 6
  * **2.12.7** Exercise 7
  * **2.12.8** Exercise 8
  * **2.12.9** Exercise 9
  * **2.12.10** Exercise 10

### Unidad III: JOINS *(Duración: 2 semanas)*
* **3.1** Cross joins
  * **3.1.1** SQL-92 syntax
  * **3.1.2** SQL-89 syntax
  * **3.1.3** Self cross joins
  * **3.1.4** Producing tables of numbers
* **3.2** Inner joins
  * **3.2.1** SQL-92 syntax
  * **3.2.2** SQL-89 syntax
  * **3.2.3** Inner join safety
* **3.3** More join examples
  * **3.3.1** Composite joins
  * **3.3.2** Non-equi joins
  * **3.3.3** Multi-join queries
* **3.4** Outer joins
  * **3.4.1** Outer joins, described
  * **3.4.2** Including missing values
  * **3.4.3** Filtering attributes from the nonpreserved side of an outer join
  * **3.4.4** Using outer joins in a multi-join query
  * **3.4.5** Using the COUNT aggregate with outer joins
* **3.5** Conclusion
* **3.6** Exercises
  * **3.6.1** Exercise 1-1
  * **3.6.2** Exercise 1-2
  * **3.6.3** Exercise 2
  * **3.6.4** Exercise 3
  * **3.6.5** Exercise 4
  * **3.6.6** Exercise 5
  * **3.6.7** Exercise 6
  * **3.6.8** Exercise 7
  * **3.6.9** Exercise 8
  * **3.6.10** Exercise 9
* **3.7** Solutions
  * **3.7.1** Exercise 1-1
  * **3.7.2** Exercise 1-2
  * **3.7.3** Exercise 2
  * **3.7.4** Exercise 3
  * **3.7.5** Exercise 4
  * **3.7.6** Exercise 5
  * **3.7.7** Exercise 6
  * **3.7.8** Exercise 7
  * **3.7.9** Exercise 8
  * **3.7.10** Exercise 9

### Unidad IV: SUBQUERIES *(Duración: 1 semana)*
* **4.1** Self-contained subqueries
  * **4.1.1** Self-contained scalar subquery examples
  * **4.1.2** Self-contained multivalued subquery examples
* **4.2** Correlated subqueries
  * **4.2.1** The EXISTS predicate
* **4.3** Returning previous or next values
* **4.4** Using running aggregates
* **4.5** Dealing with misbehaving subqueries
  * **4.5.1** NULL trouble
  * **4.5.2** Substitution errors in subquery column names
* **4.6** Conclusion
* **4.7** Exercises
  * **4.7.1** Exercise 1
  * **4.7.2** Exercise 2
  * **4.7.3** Exercise 3
  * **4.7.4** Exercise 4
  * **4.7.5** Exercise 5
  * **4.7.6** Exercise 6
  * **4.7.7** Exercise 7
  * **4.7.8** Exercise 8
  * **4.7.9** Exercise 9
  * **4.7.10** Exercise 10
* **4.8** Solutions
  * **4.8.1** Exercise 1
  * **4.8.2** Exercise 2
  * **4.8.3** Exercise 3
  * **4.8.4** Exercise 4
  * **4.8.5** Exercise 5
  * **4.8.6** Exercise 6
  * **4.8.7** Exercise 7
  * **4.8.8** Exercise 8
  * **4.8.9** Exercise 9
  * **4.8.10** Exercise 10

### Unidad V: TABLE EXPRESSIONS *(Duración: 2 semanas)*
* **5.1** Derived tables
  * **5.1.1** Assigning column aliases
  * **5.1.2** Using arguments
  * **5.1.3** Nesting
  * **5.1.4** Multiple references
* **5.2** Common table expressions
  * **5.2.1** Assigning column aliases in CTEs
  * **5.2.2** Using arguments in CTEs
  * **5.2.3** Defining multiple CTEs
  * **5.2.4** Multiple references in CTEs
  * **5.2.5** Recursive CTEs
* **5.3** Views
  * **5.3.1** Views and the ORDER BY clause
  * **5.3.2** View options
* **5.4** Inline table-valued functions
* **5.5** The APPLY operator
* **5.6** Conclusion
* **5.7** Exercises
  * **5.7.1** Exercise 1
  * **5.7.2** Exercise 2-1
  * **5.7.3** Exercise 2-2
  * **5.7.4** Exercise 3-1
  * **5.7.5** Exercise 3-2
  * **5.7.6** Exercise 4
  * **5.7.7** Exercise 5-1
  * **5.7.8** Exercise 5-2
  * **5.7.9** Exercise 6-1
  * **5.7.10** Exercise 6-2
* **5.8** Solutions
  * **5.8.1** Exercise 1
  * **5.8.2** Exercise 2-1
  * **5.8.3** Exercise 2-2
  * **5.8.4** Exercise 3-1
  * **5.8.5** Exercise 3-2
  * **5.8.6** Exercise 4
  * **5.8.7** Exercise 5-1
  * **5.8.8** Exercise 5-2
  * **5.8.9** Exercise 6-1
  * **5.8.10** Exercise 6-2

### Unidad VI: SET OPERATORS *(Duración: 1 semana)*
* **6.1** The UNION operator
  * **6.1.1** The UNION ALL operator
  * **6.1.2** The UNION (DISTINCT) operator
* **6.2** The INTERSECT operator
  * **6.2.1** The INTERSECT (DISTINCT) operator
  * **6.2.2** The INTERSECT ALL operator
* **6.3** The EXCEPT operator
  * **6.3.1** The EXCEPT (DISTINCT) operator
  * **6.3.2** The EXCEPT ALL operator
* **6.4** Precedence
* **6.5** Circumventing unsupported logical phases
* **6.6** Conclusion
* **6.7** Exercises
  * **6.7.1** Exercise 1
  * **6.7.2** Exercise 2
  * **6.7.3** Exercise 3
  * **6.7.4** Exercise 4
  * **6.7.5** Exercise 5
  * **6.7.6** Exercise 6
* **6.8** Solutions
  * **6.8.1** Exercise 1
  * **6.8.2** Exercise 2
  * **6.8.3** Exercise 3
  * **6.8.4** Exercise 4
  * **6.8.5** Exercise 5
  * **6.8.6** Exercise 6

### Unidad VII: T-SQL FOR DATA ANALYSIS *(Duración: 3 semanas)*
* **7.1** Window functions
  * **7.1.1** Ranking window functions
  * **7.1.2** Offset window functions
  * **7.1.3** Aggregate window functions
  * **7.1.4** The WINDOW clause
* **7.2** Pivoting data
  * **7.2.1** Pivoting with a grouped query
  * **7.2.2** Pivoting with the PIVOT operator
* **7.3** Unpivoting data
  * **7.3.1** Unpivoting with the APPLY operator
  * **7.3.2** Unpivoting with the UNPIVOT operator
* **7.4** Grouping sets
  * **7.4.1** The GROUPING SETS subclause
  * **7.4.2** The CUBE subclause
  * **7.4.3** The ROLLUP subclause
  * **7.4.4** The GROUPING and GROUPING_ID functions
* **7.5** Time series
  * **7.5.1** Sample data
  * **7.5.2** The DATE_BUCKET function
  * **7.5.3** Custom computation of start of containing bucket
  * **7.5.4** Applying bucket logic to sample data
  * **7.5.5** Gap filling
* **7.6** Conclusion
* **7.7** Exercises
  * **7.7.1** Exercise 1
  * **7.7.2** Exercise 2
  * **7.7.3** Exercise 3
  * **7.7.4** Exercise 4
  * **7.7.5** Exercise 5
  * **7.7.6** Exercise 6
  * **7.7.7** Exercise 7
  * **7.7.8** Exercise 8
* **7.8** Solutions
  * **7.8.1** Exercise 1
  * **7.8.2** Exercise 2
  * **7.8.3** Exercise 3
  * **7.8.4** Exercise 4
  * **7.8.5** Exercise 5
  * **7.8.6** Exercise 6
  * **7.8.7** Exercise 7
  * **7.8.8** Exercise 8

### Unidad VIII: DATA MODIFICATION *(Duración: 2 semanas)*
* **8.1** Inserting data
  * **8.1.1** The INSERT VALUES statement
  * **8.1.2** The INSERT SELECT statement
  * **8.1.3** The INSERT EXEC statement
  * **8.1.4** The SELECT INTO statement
  * **8.1.5** The BULK INSERT statement
  * **8.1.6** The identity property and the sequence object
* **8.2** Deleting data
  * **8.2.1** The DELETE statement
  * **8.2.2** The TRUNCATE statement
  * **8.2.3** DELETE based on a join
* **8.3** Updating data
  * **8.3.1** The UPDATE statement
  * **8.3.2** UPDATE based on a join
  * **8.3.3** Assignment UPDATE
* **8.4** Merging data
* **8.5** Modifying data through table expressions
* **8.6** Modifications with TOP and OFFSET-FETCH
* **8.7** The OUTPUT clause
  * **8.7.1** INSERT with OUTPUT
  * **8.7.2** DELETE with OUTPUT
  * **8.7.3** UPDATE with OUTPUT
  * **8.7.4** MERGE with OUTPUT
  * **8.7.5** Nested DML
* **8.8** Conclusion
* **8.9** Exercises
  * **8.9.1** Exercise 1
  * **8.9.2** Exercise 2
  * **8.9.3** Exercise 3
  * **8.9.4** Exercise 4
  * **8.9.5** Exercise 5
  * **8.9.6** Exercise 6
* **8.10** Solutions
  * **8.10.1** Exercise 1
  * **8.10.2** Exercise 2
  * **8.10.3** Exercise 3
  * **8.10.4** Exercise 4
  * **8.10.5** Exercise 5
  * **8.10.6** Exercise 6

### Unidad IX: TEMPORAL TABLES *(Duración: 1 semana)*
* **9.1** Creating tables
* **9.2** Modifying data
* **9.3** Querying data
* **9.4** Conclusion
* **9.5** Exercises
  * **9.5.1** Exercise 1
  * **9.5.2** Exercise 2
  * **9.5.3** Exercise 3
  * **9.5.4** Exercise 4
* **9.6** Solutions
  * **9.6.1** Exercise 1
  * **9.6.2** Exercise 2
  * **9.6.3** Exercise 3
  * **9.6.4** Exercise 4

### Unidad X: TRANSACTIONS AND CONCURRENCY *(Duración: 2 semanas)*
* **10.1** Transactions
* **10.2** Locks and blocking
  * **10.2.1** Locks
  * **10.2.2** Troubleshooting blocking
* **10.3** Isolation levels
  * **10.3.1** The READ UNCOMMITTED isolation level
  * **10.3.2** The READ COMMITTED isolation level
  * **10.3.3** The REPEATABLE READ isolation level
  * **10.3.4** The SERIALIZABLE isolation level
  * **10.3.5** Isolation levels based on row versioning
  * **10.3.6** Summary of isolation levels
* **10.4** Deadlocks
* **10.5** Conclusion
* **10.6** Exercises
  * **10.6.1** Exercise 1
  * **10.6.2** Exercise 2
  * **10.6.3** Exercise 3

### Unidad XI: SQL GRAPH *(Duración: 3 semanas)*
* **11.1** Creating tables
  * **11.1.1** Traditional modeling
  * **11.1.2** Graph modeling
* **11.2** Querying data
  * **11.2.1** Using the MATCH clause
  * **11.2.2** Recursive queries
  * **11.2.3** Using the SHORTEST_PATH option
  * **11.2.4** SQL Graph querying features that are still missing
* **11.3** Data modification considerations
  * **11.3.1** Deleting and updating data
  * **11.3.2** Merging data
* **11.4** Conclusion
* **11.5** Exercises
  * **11.5.1** Exercise 1
  * **11.5.2** Exercise 2
  * **11.5.3** Exercise 3
  * **11.5.4** Exercise 4
* **11.6** Solutions
  * **11.6.1** Exercise 1
  * **11.6.2** Exercise 2
  * **11.6.3** Exercise 3
  * **11.6.4** Exercise 4
* **11.7** Cleanup

### Unidad XII: PROGRAMMABLE OBJECTS *(Duración: 2 semanas)*
* **12.1** Variables
* **12.2** Batches
  * **12.2.1** A batch as a unit of parsing
  * **12.2.2** Batches and variables
  * **12.2.3** Statements that cannot be combined in the same batch
  * **12.2.4** A batch as a unit of resolution
  * **12.2.5** The GO n option
* **12.3** Flow elements
  * **12.3.1** The IF . . . ELSE flow element
  * **12.3.2** The WHILE flow element
* **12.4** Cursors
* **12.5** Temporary tables
  * **12.5.1** Local temporary tables
  * **12.5.2** Global temporary tables
  * **12.5.3** Table variables
  * **12.5.4** Table types
* **12.6** Dynamic SQL
  * **12.6.1** The EXEC command
  * **12.6.2** The sp_executesql stored procedure
  * **12.6.3** Using PIVOT with Dynamic SQL
* **12.7** Routines
  * **12.7.1** User-defined functions
  * **12.7.2** Stored procedures
  * **12.7.3** Triggers
* **12.8** Error handling
* **12.9** Conclusion

### Appendix: Getting started

### Index

---

## 3. Análisis de Tiempos, Prácticas y Tareas

Las duraciones, prácticas y entregables son una **propuesta mía**, no vienen del libro. Cálculo: páginas del capítulo en el PDF ÷ 30, redondeado hacia arriba (ritmo supuesto, no medido).
Total: **23 semanas** (sin contar el apéndice).

| Unidad | Páginas PDF | Duración sugerida | Práctica de laboratorio sugerida | Tarea / entregable para el alumno |
|---|---|---|---|---|
| **I. Background to T-SQL querying and programming** | 26 | 1 sem. | Instalar el entorno (ver apéndice) y crear tablas con restricciones. | Script de creación de tablas comentado. |
| **II. Single-table queries** | 90 | 3 sem. | Resolver los Exercises del capítulo: filtros, agrupación, texto y fechas. | Script de consultas con comentarios. |
| **III. Joins** | 32 | 2 sem. | Practicar cross, inner y outer joins. | Reporte multitabla. |
| **IV. Subqueries** | 28 | 1 sem. | Comparar subconsultas autocontenidas y correlacionadas. | Cuaderno de consultas comparativas. |
| **V. Table expressions** | 34 | 2 sem. | Reescribir una consulta con derived tables, CTEs, views y APPLY. | Comparación de las versiones. |
| **VI. Set operators** | 20 | 1 sem. | Usar UNION, INTERSECT y EXCEPT. | Informe de conciliación de dos conjuntos. |
| **VII. T-SQL for data analysis** | 62 | 3 sem. | Aplicar window functions, pivot, grouping sets y series de tiempo. | Reporte analítico. |
| **VIII. Data modification** | 50 | 2 sem. | Insertar, borrar, actualizar y usar MERGE y OUTPUT. | Script de carga con auditoría. |
| **IX. Temporal tables** | 24 | 1 sem. | Crear y consultar una temporal table. | Historial de cambios documentado. |
| **X. Transactions and concurrency** | 42 | 2 sem. | Reproducir bloqueos, niveles de aislamiento y un deadlock. | Bitácora de pruebas. |
| **XI. SQL Graph** | 82 | 3 sem. | Modelar nodos y aristas y consultar con MATCH y SHORTEST_PATH. | Modelo de grafo con consultas. |
| **XII. Programmable objects** | 36 | 2 sem. | Crear procedimientos, funciones, triggers y manejo de errores. | Proyecto final de objetos programables. |

---

## 4. Propuesta de Evaluación Sin Backend (Web Estática)

Propuesta mía, adaptada de la plantilla.

1. **Quizzes interactivos en el navegador (JS/JSON):** preguntas, respuestas y explicaciones en un `.json`; `localStorage` para guardar el progreso.
2. **Laboratorio en SQL Server local:** el alumno ejecuta sus consultas con la base de ejemplo TSQLV6 del libro y compara con la salida esperada. SQLite en el navegador no sirve para evaluar T-SQL, porque es otro dialecto.
3. **Autoevaluación con bloques desplegables:** `<details><summary>Ver solución y explicación</summary>...</details>`.
4. **Rúbricas y checklists** para el modelado, las transacciones y el proyecto final.
5. **Comunidad opcional:** comentarios con **Giscus** (basado en GitHub Discussions).
