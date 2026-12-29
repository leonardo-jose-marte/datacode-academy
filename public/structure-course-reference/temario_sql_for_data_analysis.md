# SQL for Data Analysis: Roadmap Completo (O'Reilly — Cathy Tanimura, 2021)

> **Propósito:** Guía estructurada y autoguiada diseñada para documentación estática (**MkDocs** / **Astro**), basada en el índice completo del libro **SQL for Data Analysis** (Cathy Tanimura, O'Reilly Media, primera edición, septiembre de 2021), cubriendo desde los fundamentos del análisis con SQL hasta el análisis de series de tiempo, cohortes, texto, anomalías y experimentos.

---

## 1. Mapa de Ruta (Diagrama en Texto Plano)

```text
[SQL FOR DATA ANALYSIS — Cathy Tanimura (O'Reilly, 2021) — Preface + 9 capítulos + Index]
        │
        ▼
[Preface — 0.5 semana]
        │
        ▼
[Capítulo 1: Analysis with SQL — 1 semana]
        │
        ▼
[Capítulo 2: Preparing Data for Analysis — 2 semanas]
        │
        ▼
[Capítulo 3: Time Series Analysis — 3 semanas]
        │
        ▼
[Capítulo 4: Cohort Analysis — 3 semanas]
        │
        ▼
[Capítulo 5: Text Analysis — 3 semanas]
        │
        ▼
[Capítulo 6: Anomaly Detection — 2 semanas]
        │
        ▼
[Capítulo 7: Experiment Analysis — 1 semana]
        │
        ▼
[Capítulo 8: Creating Complex Data Sets for Analysis — 2 semanas]
        │
        ▼
[Capítulo 9: Conclusion — 1 semana]
        │
        ▼
[Index — material de consulta]
```

---

## 2. Índice Decimal Completo

> **Nota:** El libro no numera sus secciones. La numeración decimal se generó únicamente a partir de la jerarquía del índice del libro (capítulo → sección → subsección). Los títulos se conservan en inglés, tal cual aparecen en el libro.

### Preface *(Duración: 0.5 semana)*

### Capítulo 1: ANALYSIS WITH SQL *(Duración: 1 semana)*
* **1.1** What Is Data Analysis?
* **1.2** Why SQL?
  * **1.2.1** What Is SQL?
  * **1.2.2** Benefits of SQL
  * **1.2.3** SQL Versus R or Python
  * **1.2.4** SQL as Part of the Data Analysis Workflow
* **1.3** Database Types and How to Work with Them
  * **1.3.1** Row-Store Databases
  * **1.3.2** Column-Store Databases
  * **1.3.3** Other Types of Data Infrastructure
* **1.4** Conclusion

### Capítulo 2: PREPARING DATA FOR ANALYSIS *(Duración: 2 semanas)*
* **2.1** Types of Data
  * **2.1.1** Database Data Types
  * **2.1.2** Structured Versus Unstructured
  * **2.1.3** Quantitative Versus Qualitative Data
  * **2.1.4** First-, Second-, and Third-Party Data
  * **2.1.5** Sparse Data
* **2.2** SQL Query Structure
* **2.3** Profiling: Distributions
  * **2.3.1** Histograms and Frequencies
  * **2.3.2** Binning
  * **2.3.3** n-Tiles
* **2.4** Profiling: Data Quality
  * **2.4.1** Detecting Duplicates
  * **2.4.2** Deduplication with `GROUP BY` and `DISTINCT`
* **2.5** Preparing: Data Cleaning
  * **2.5.1** Cleaning Data with `CASE` Transformations
  * **2.5.2** Type Conversions and Casting
  * **2.5.3** Dealing with Nulls: `coalesce`, `nullif`, `nvl` Functions
  * **2.5.4** Missing Data
* **2.6** Preparing: Shaping Data
  * **2.6.1** For Which Output: BI, Visualization, Statistics, ML
  * **2.6.2** Pivoting with `CASE` Statements
  * **2.6.3** Unpivoting with `UNION` Statements
  * **2.6.4** `pivot` and `unpivot` Functions
* **2.7** Conclusion

### Capítulo 3: TIME SERIES ANALYSIS *(Duración: 3 semanas)*
* **3.1** Date, Datetime, and Time Manipulations
  * **3.1.1** Time Zone Conversions
  * **3.1.2** Date and Timestamp Format Conversions
  * **3.1.3** Date Math
  * **3.1.4** Time Math
  * **3.1.5** Joining Data from Different Sources
* **3.2** The Retail Sales Data Set
* **3.3** Trending the Data
  * **3.3.1** Simple Trends
  * **3.3.2** Comparing Components
  * **3.3.3** Percent of Total Calculations
  * **3.3.4** Indexing to See Percent Change over Time
* **3.4** Rolling Time Windows
  * **3.4.1** Calculating Rolling Time Windows
  * **3.4.2** Rolling Time Windows with Sparse Data
  * **3.4.3** Calculating Cumulative Values
* **3.5** Analyzing with Seasonality
  * **3.5.1** Period-over-Period Comparisons: YoY and MoM
  * **3.5.2** Period-over-Period Comparisons: Same Month Versus Last Year
  * **3.5.3** Comparing to Multiple Prior Periods
* **3.6** Conclusion

### Capítulo 4: COHORT ANALYSIS *(Duración: 3 semanas)*
* **4.1** Cohorts: A Useful Analysis Framework
* **4.2** The Legislators Data Set
* **4.3** Retention
  * **4.3.1** SQL for a Basic Retention Curve
  * **4.3.2** Adjusting Time Series to Increase Retention Accuracy
  * **4.3.3** Cohorts Derived from the Time Series Itself
  * **4.3.4** Defining the Cohort from a Separate Table
  * **4.3.5** Dealing with Sparse Cohorts
  * **4.3.6** Defining Cohorts from Dates Other Than the First Date
* **4.4** Related Cohort Analyses
  * **4.4.1** Survivorship
  * **4.4.2** Returnship, or Repeat Purchase Behavior
  * **4.4.3** Cumulative Calculations
* **4.5** Cross-Section Analysis, Through a Cohort Lens
* **4.6** Conclusion

### Capítulo 5: TEXT ANALYSIS *(Duración: 3 semanas)*
* **5.1** Why Text Analysis with SQL?
  * **5.1.1** What Is Text Analysis?
  * **5.1.2** Why SQL Is a Good Choice for Text Analysis
  * **5.1.3** When SQL Is Not a Good Choice
* **5.2** The UFO Sightings Data Set
* **5.3** Text Characteristics
* **5.4** Text Parsing
* **5.5** Text Transformations
* **5.6** Finding Elements Within Larger Blocks of Text
  * **5.6.1** Wildcard Matches: `LIKE`, `ILIKE`
  * **5.6.2** Exact Matches: `IN`, `NOT IN`
  * **5.6.3** Regular Expressions
* **5.7** Constructing and Reshaping Text
  * **5.7.1** Concatenation
  * **5.7.2** Reshaping Text
* **5.8** Conclusion

### Capítulo 6: ANOMALY DETECTION *(Duración: 2 semanas)*
* **6.1** Capabilities and Limits of SQL for Anomaly Detection
* **6.2** The Data Set
* **6.3** Detecting Outliers
  * **6.3.1** Sorting to Find Anomalies
  * **6.3.2** Calculating Percentiles and Standard Deviations to Find Anomalies
  * **6.3.3** Graphing to Find Anomalies Visually
* **6.4** Forms of Anomalies
  * **6.4.1** Anomalous Values
  * **6.4.2** Anomalous Counts or Frequencies
  * **6.4.3** Anomalies from the Absence of Data
* **6.5** Handling Anomalies
  * **6.5.1** Investigation
  * **6.5.2** Removal
  * **6.5.3** Replacement with Alternate Values
  * **6.5.4** Rescaling
* **6.6** Conclusion

### Capítulo 7: EXPERIMENT ANALYSIS *(Duración: 1 semana)*
* **7.1** Strengths and Limits of Experiment Analysis with SQL
* **7.2** The Data Set
* **7.3** Types of Experiments
  * **7.3.1** Experiments with Binary Outcomes: The Chi-Squared Test
  * **7.3.2** Experiments with Continuous Outcomes: The t-Test
* **7.4** Challenges with Experiments and Options for Rescuing Flawed Experiments
  * **7.4.1** Variant Assignment
  * **7.4.2** Outliers
  * **7.4.3** Time Boxing
  * **7.4.4** Repeated Exposure Experiments
* **7.5** When Controlled Experiments Aren’t Possible: Alternative Analyses
  * **7.5.1** Pre-/Post-Analysis
  * **7.5.2** Natural Experiment Analysis
  * **7.5.3** Analysis of Populations Around a Threshold
* **7.6** Conclusion

### Capítulo 8: CREATING COMPLEX DATA SETS FOR ANALYSIS *(Duración: 2 semanas)*
* **8.1** When to Use SQL for Complex Data Sets
  * **8.1.1** Advantages of Using SQL
  * **8.1.2** When to Build into ETL Instead
  * **8.1.3** When to Put Logic in Other Tools
* **8.2** Code Organization
  * **8.2.1** Commenting
  * **8.2.2** Capitalization, Indentation, Parentheses, and Other Formatting Tricks
  * **8.2.3** Storing Code
* **8.3** Organizing Computations
  * **8.3.1** Understanding Order of SQL Clause Evaluation
  * **8.3.2** Subqueries
  * **8.3.3** Temporary Tables
  * **8.3.4** Common Table Expressions
  * **8.3.5** `grouping sets`
* **8.4** Managing Data Set Size and Privacy Concerns
  * **8.4.1** Sampling with `%`, `mod`
  * **8.4.2** Reducing Dimensionality
  * **8.4.3** PII and Data Privacy
* **8.5** Conclusion

### Capítulo 9: CONCLUSION *(Duración: 1 semana)*
* **9.1** Funnel Analysis
* **9.2** Churn, Lapse, and Other Definitions of Departure
* **9.3** Basket Analysis
* **9.4** Resources
  * **9.4.1** Books and Blogs
  * **9.4.2** Data Sets
* **9.5** Final Thoughts

### Index *(Material de consulta, sin semanas asignadas)*

---

## 3. Análisis de Tiempos

Los capítulos 1–9 suman **18 semanas** (1+2+3+3+3+2+1+2+1). Con el **Preface** (0.5 semana), la ruta completa cubre **18.5 semanas**.

> **Criterio de las duraciones (sugerencia, no proviene del libro):** ~20 páginas por semana entre lectura y práctica, redondeando al entero más cercano (mínimo 1 semana por capítulo). Las páginas se cuentan desde el inicio de cada capítulo hasta la página anterior al siguiente, incluyendo las páginas en blanco intermedias.

| Unidad | Duración sugerida | Páginas del libro |
|---|---|---|
| **Preface** | 0.5 semana | desde ix |
| **1. Analysis with SQL** | 1 semana | 1–18 |
| **2. Preparing Data for Analysis** | 2 semanas | 19–60 |
| **3. Time Series Analysis** | 3 semanas | 61–120 |
| **4. Cohort Analysis** | 3 semanas | 121–174 |
| **5. Text Analysis** | 3 semanas | 175–226 |
| **6. Anomaly Detection** | 2 semanas | 227–266 |
| **7. Experiment Analysis** | 1 semana | 267–286 |
| **8. Creating Complex Data Sets for Analysis** | 2 semanas | 287–316 |
| **9. Conclusion** | 1 semana | 317–328 |
| **Index** | Consulta | desde 329 |
| **Total** | **18.5 semanas** | |
