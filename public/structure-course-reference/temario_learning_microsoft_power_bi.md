# Learning Microsoft Power BI: Roadmap Completo (O'Reilly — Jeremey Arnold, 2022)

> **Propósito:** Guía estructurada y autoguiada diseñada para documentación estática (**MkDocs** / **Astro**), basada en la estructura real del libro **Learning Microsoft Power BI: Transforming Data into Insights** (Jeremey Arnold, O'Reilly Media, edición *Early Release*, septiembre de 2022), cubriendo desde los fundamentos de Power BI y su interfaz hasta modelado, visualización, DAX, Power BI Service, licenciamiento y herramientas de terceros.

---

## 1. Mapa de Ruta (Diagrama en Texto Plano)

```text
[LEARNING MICROSOFT POWER BI — Jeremey Arnold (O'Reilly, 2022, Early Release) — Preface + 10 capítulos + 2 apéndices]
        │
        ▼
[Preface — 0.5 semana]
        │
        ▼
[Capítulo 1: Intro to Power BI — 1 semana]
        │
        ▼
[Capítulo 2: The Report and Data Views — 2 semanas]
        │
        ▼
[Capítulo 3: Importing and Modeling Our Data — 2 semanas]
        │
        ▼
[Capítulo 4: Let’s Make Some Pictures (Visualizing Data 101) — 2 semanas]
        │
        ▼
[Capítulo 5: Aggregations, Measures, and DAX — 2 semanas]
        │
        ▼
[Capítulo 6: Putting the Puzzle Pieces Together: From Raw Data to Report — 2 semanas]
        │
        ▼
[Capítulo 7: Advanced Reporting Topics in Power BI — 1 semana]
        │
        ▼
[Capítulo 8: Introduction to Power BI Service — 2 semanas]
        │
        ▼
[Capítulo 9: Licensing and Deployment Tips — 1 semana]
        │
        ▼
[Capítulo 10: Third-Party Tools — 2 semanas]
        │
        ▼
[Apéndice A: Commonly Used DAX Expressions — 1 semana]
        │
        ▼
[Apéndice B: Some Favorite Custom Visuals — 1 semana]
        │
        ▼
[About the Author — cierre]
```

---

## 2. Índice Decimal Completo

> **Nota sobre cómo se obtuvo este índice:** el libro no incluye tabla de contenido. El índice se reconstruyó a partir de los títulos reales presentes en las 367 páginas del PDF, y su jerarquía sigue el estilo tipográfico del libro (capítulo → sección → subsección → sub-subsección). Los títulos se conservan en inglés, tal cual aparecen. La numeración decimal fue generada por esa jerarquía; el libro no numera sus secciones.
>
> **Elementos que no se listan como temas:** la dedicatoria, el historial de revisiones, el encabezado repetido «A NOTE FOR EARLY RELEASE READERS» al inicio de cada capítulo y las etiquetas de recuadro (TIP, NOTE, WARNING). En el Apéndice A, cada función incluye siempre los apartados **Definition**, **Syntax** y **Example**, que no se repiten en el índice.

### Preface *(Duración: 0.5 semana)*
* **P.1** Navigating This Book
* **P.2** Conventions Used in This Book
* **P.3** Using Code Examples
* **P.4** O’Reilly Online Learning
* **P.5** How to Contact Us
* **P.6** Acknowledgments

### Capítulo 1: INTRO TO POWER BI *(Duración: 1 semana)*
* **1.1** What Is Power BI?
  * **1.1.1** Power BI Components
  * **1.1.2** Power BI Desktop
  * **1.1.3** The Power BI Service
  * **1.1.4** The Power Platform
* **1.2** How Did We Get to Power BI?
  * **1.2.1** SQL Server: Microsoft’s Relational Database
    * **1.2.1.1** SQL Server Analysis Services Multidimensional: One Small Step into BI
    * **1.2.1.2** SQL Server Reporting Services: Pixel-Perfect Reporting, Automated Reports, and More
    * **1.2.1.3** Excel: A Self-Service BI Tool
    * **1.2.1.4** Power Pivot
    * **1.2.1.5** Important New Functionality That Leads to Power BI
    * **1.2.1.6** Power BI Desktop Is Born
* **1.3** Power BI Desktop Under the Hood
  * **1.3.1** VertiPaq: The Storage Engine
  * **1.3.2** DAX: The Formula Engine
* **1.4** What Makes Power BI Different from Its Competitors?
* **1.5** Summary

### Capítulo 2: THE REPORT AND DATA VIEWS *(Duración: 2 semanas)*
* **2.1** Report View: Home Section of the Ribbon
  * **2.1.1** The Clipboard Subsection
  * **2.1.2** The Data Subsection
  * **2.1.3** The Queries Subsection
  * **2.1.4** The Insert Subsection
  * **2.1.5** The Calculations Subsection
  * **2.1.6** The Final Subsections: Sensitivity and Share
* **2.2** Report View: The Insert Tab
  * **2.2.1** The Pages Subsection
  * **2.2.2** The Visuals Subsection
  * **2.2.3** The AI Visuals Subsection
  * **2.2.4** The Power Platform Subsection
  * **2.2.5** The Elements Subsection
* **2.3** Report View: The Modeling Tab
  * **2.3.1** The Relationships Subsection
  * **2.3.2** The Calculations Subsection
  * **2.3.3** The Page Refresh Subsection
  * **2.3.4** The What If Subsection
  * **2.3.5** The Security Subsection
  * **2.3.6** The Q&A Subsection
* **2.4** Report View: The View Tab
  * **2.4.1** The Themes Subsection
  * **2.4.2** The Scale to Fit Subsection
  * **2.4.3** The Page Options Subsection
  * **2.4.4** The Show Panes Subsection
* **2.5** Report View: Help Section
* **2.6** Report View: External Tools Section
* **2.7** The Pane Interface of the Report View
  * **2.7.1** Visualizations Pane
  * **2.7.2** Fields and Filters Panes
  * **2.7.3** A Quick Rundown of the Other Panes
* **2.8** Data View
* **2.9** Summary

### Capítulo 3: IMPORTING AND MODELING OUR DATA *(Duración: 2 semanas)*
* **3.1** Getting Our Data
  * **3.1.1** The Power Query Ribbon
    * **3.1.1.1** The Home Tab
    * **3.1.1.2** The Transform Tab
    * **3.1.1.3** The Add Column Tab
  * **3.1.2** The Model View
    * **3.1.2.1** What Is a Relationship?
    * **3.1.2.2** The Properties Pane

### Capítulo 4: LET’S MAKE SOME PICTURES (VISUALIZING DATA 101) *(Duración: 2 semanas)*
* **4.1** Why Visualize Data?
* **4.2** The Visualizations Pane
  * **4.2.1** Fields
  * **4.2.2** Format
  * **4.2.3** Analytics
* **4.3** Visual Interactivity
* **4.4** Column and Bar Charts
  * **4.4.1** Stacked Bar and Column Charts
  * **4.4.2** Clustered Bar and Column Charts
  * **4.4.3** 100% Stacked Bar and Column Charts
  * **4.4.4** Small Multiples
  * **4.4.5** Waterfall Chart
* **4.5** Line and Area Charts
  * **4.5.1** Line Chart
  * **4.5.2** Area Chart
  * **4.5.3** Stacked Area Chart
  * **4.5.4** Line and Stacked Column Chart / Clustered Column Chart
  * **4.5.5** Ribbon Chart
* **4.6** Donuts, Dots, and Maps, Oh My!
  * **4.6.1** Funnel Chart
  * **4.6.2** Scatter Chart
  * **4.6.3** Pie and Donut Chart
  * **4.6.4** Treemap
  * **4.6.5** Map Visuals
* **4.7** The “Flat” Visuals
  * **4.7.1** Gauge
  * **4.7.2** Card/Multi-Row Card
  * **4.7.3** KPI (Key Performance Indicator)
  * **4.7.4** Table/Matrix
  * **4.7.5** Slicer
* **4.8** Conclusion

### Capítulo 5: AGGREGATIONS, MEASURES, AND DAX *(Duración: 2 semanas)*
* **5.1** A Primer on the DAX Language
  * **5.1.1** Measures
  * **5.1.2** Calculated Columns
  * **5.1.3** Calculated Tables
  * **5.1.4** Types of Functions
* **5.2** Aggregations, More Than Some Sums
  * **5.2.1** Sum
  * **5.2.2** Average
  * **5.2.3** Minimum and Maximum
  * **5.2.4** Standard Deviation, Variance, and Median
  * **5.2.5** Count and Count (Distinct)
  * **5.2.6** First, Last, Earliest, and Latest
* **5.3** Measures and DAX Fundamentals
  * **5.3.1** Implicit and Explicit Measures
  * **5.3.2** DAX Syntax Fundamentals
  * **5.3.3** `CALCULATE`
  * **5.3.4** We Heard You Like DAX, So We Put Some DAX in Your DAX
  * **5.3.5** Row and Filter Context
  * **5.3.6** One Final DAX Example

### Capítulo 6: PUTTING THE PUZZLE PIECES TOGETHER: FROM RAW DATA TO REPORT *(Duración: 2 semanas)*
* **6.1** Your First Data Import
  * **6.1.1** Choose and Transform the Data When You Import
  * **6.1.2** Transformations in Power Query
* **6.2** Second Data Import and Wrangling
  * **6.2.1** Consolidating Tables with Append
  * **6.2.2** Using Merge to Get Columns from Other Tables
* **6.3** Building Relationships
  * **6.3.1** Hiding Tables
  * **6.3.2** Identifying Our Relationship Columns
  * **6.3.3** Time to Get Building
* **6.4** Let’s Get Reporting!
  * **6.4.1** We Need a Name...
  * **6.4.2** Cards Help Identify Important Data Points
  * **6.4.3** Bars, Columns, and Lines
* **6.5** Conclusion

### Capítulo 7: ADVANCED REPORTING TOPICS IN POWER BI *(Duración: 1 semana)*
* **7.1** AI-Powered Visuals
  * **7.1.1** Key Influencers
  * **7.1.2** Decomposition Tree
  * **7.1.3** Q&A
  * **7.1.4** Smart Narrative
* **7.2** What-If Analysis
  * **7.2.1** Parameter Setup
  * **7.2.2** DAX Integration of the Parameter
  * **7.2.3** Parameter Modification
* **7.3** R and Python Integration
  * **7.3.1** Limitations of Using R and Python
  * **7.3.2** Enabling R and Python for Power BI
  * **7.3.3** R and Python in Power Query
  * **7.3.4** R and Python Visuals
* **7.4** Conclusion

### Capítulo 8: INTRODUCTION TO POWER BI SERVICE *(Duración: 2 semanas)*
* **8.1** The Basics of Service: What You Need to Know
* **8.2** The Navigation Menu
  * **8.2.1** Home and Browse
  * **8.2.2** Create
  * **8.2.3** Data Hub
  * **8.2.4** Settings
  * **8.2.5** Metrics
  * **8.2.6** Apps
  * **8.2.7** Deployment Pipelines
  * **8.2.8** Learn
* **8.3** Publishing Your Work
* **8.4** What Is a Workspace?
  * **8.4.1** My Workspace
  * **8.4.2** Shared Capacity Workspaces
  * **8.4.3** Dataflows in Shared Workspaces
* **8.5** Putting Your Data in Front of Others
  * **8.5.1** Adding Users to a Workspace
  * **8.5.2** Sharing via a Link or Teams
  * **8.5.3** Sharing via SharePoint
  * **8.5.4** Creating an App
* **8.6** Conclusion

### Capítulo 9: LICENSING AND DEPLOYMENT TIPS *(Duración: 1 semana)*
* **9.1** Licensing
  * **9.1.1** Pro Licensing
  * **9.1.2** Premium Per User Licensing
  * **9.1.3** Premium Per Capacity, the Big Boy
    * **9.1.3.1** Is Premium Per Capacity right for you?
    * **9.1.3.2** Small business licensing example
    * **9.1.3.3** Multinational organization licensing example
* **9.2** Workspace and App Management
  * **9.2.1** Workspace Generation and Access Control
  * **9.2.2** Managing Users in a Workspace
  * **9.2.3** Adding Users to Roles for RLS Implementation
  * **9.2.4** App Creation and Management
  * **9.2.5** The Golden Dataset(s)
* **9.3** Conclusion

### Capítulo 10: THIRD-PARTY TOOLS *(Duración: 2 semanas)*
* **10.1** Get to Know Business Ops
  * **10.1.1** Add External Tools, Remove External Tools, and Modify Display Order
  * **10.1.2** Learning, Theme Generation, Visual Generation
  * **10.1.3** Additional DAX Resources
* **10.2** DAX Studio
* **10.3** Tabular Editor
  * **10.3.1** Creating Roles
  * **10.3.2** Table and Measure Management
* **10.4** The ALM Toolkit for Power BI
* **10.5** Bravo
  * **10.5.1** Analyze Model
  * **10.5.2** DAX Formatting
  * **10.5.3** Manage Dates
  * **10.5.4** Export Data
* **10.6** Conclusion

### Apéndice A: COMMONLY USED DAX EXPRESSIONS *(Duración: 1 semana)*
* **A.1** Aggregation Functions
  * **A.1.1** `AVERAGE`
  * **A.1.2** `AVERAGEX`
  * **A.1.3** `COUNT`
  * **A.1.4** `DISTINCTCOUNT`
  * **A.1.5** `MAX`
  * **A.1.6** `MAXX`
  * **A.1.7** `MIN`
  * **A.1.8** `MINX`
  * **A.1.9** `SUM`
  * **A.1.10** `SUMX`
  * **A.1.11** `PRODUCT`
  * **A.1.12** `PRODUCTX`
* **A.2** Date and Time Functions
  * **A.2.1** `CALENDAR`
  * **A.2.2** `DATEDIFF`
  * **A.2.3** `DAY`
  * **A.2.4** `MONTH`
  * **A.2.5** `TODAY`
  * **A.2.6** `YEAR`
* **A.3** Time Intelligence Functions
  * **A.3.1** `DATEADD`
  * **A.3.2** `DATESMTD`
  * **A.3.3** `DATESQTD`
  * **A.3.4** `DATESYTD`
* **A.4** Filter Functions
  * **A.4.1** `ALL`
  * **A.4.2** `ALLEXCEPT`
  * **A.4.3** `CALCULATE`
* **A.5** Logical Functions
  * **A.5.1** `AND`
  * **A.5.2** `COALESCE`
  * **A.5.3** `IF`
  * **A.5.4** `OR`
* **A.6** DAX Operators

### Apéndice B: SOME FAVORITE CUSTOM VISUALS *(Duración: 1 semana)*
* **B.1** Adding Custom Visuals to Power BI Desktop
* **B.2** Ten of My Favorite Custom Visuals
  * **B.2.1** Advance Card
  * **B.2.2** Chiclet Slicer
  * **B.2.3** Drilldown Choropleth
  * **B.2.4** Forecasting with ARIMA
  * **B.2.5** Gantt Chart
  * **B.2.6** Radar Chart
  * **B.2.7** Route Map
  * **B.2.8** Scroller
  * **B.2.9** Sunburst Chart
  * **B.2.10** Word Cloud
* **B.3** Charticulator

### About the Author *(Material de cierre, sin semanas asignadas)*

---

## 3. Análisis de Tiempos

Los capítulos 1–10 suman **17 semanas** (1+2+2+2+2+2+1+2+1+2). Con los **Apéndices A y B** (1 semana cada uno) suman **19 semanas**, y con el **Preface** (0.5 semana) la ruta completa cubre **19.5 semanas**.

> **Criterio de las duraciones (sugerencia, no proviene del libro):** ~20 páginas por semana entre lectura y práctica, redondeando al entero más cercano (mínimo 1 semana por unidad), el mismo criterio usado en el temario de *SQL for Data Analysis*. Las páginas son las del archivo PDF, porque este PDF no trae numeración impresa, y cada rango va desde el inicio de la unidad hasta la página anterior a la siguiente. Incluyen las páginas con capturas de pantalla.

| Unidad | Duración sugerida | Páginas del PDF |
|---|---|---|
| **Preface** | 0.5 semana | 6–12 |
| **1. Intro to Power BI** | 1 semana | 13–29 |
| **2. The Report and Data Views** | 2 semanas | 30–66 |
| **3. Importing and Modeling Our Data** | 2 semanas | 67–99 |
| **4. Let’s Make Some Pictures (Visualizing Data 101)** | 2 semanas | 100–137 |
| **5. Aggregations, Measures, and DAX** | 2 semanas | 138–171 |
| **6. Putting the Puzzle Pieces Together: From Raw Data to Report** | 2 semanas | 172–215 |
| **7. Advanced Reporting Topics in Power BI** | 1 semana | 216–242 |
| **8. Introduction to Power BI Service** | 2 semanas | 243–278 |
| **9. Licensing and Deployment Tips** | 1 semana | 279–305 |
| **10. Third-Party Tools** | 2 semanas | 306–338 |
| **Apéndice A. Commonly Used DAX Expressions** | 1 semana | 339–353 |
| **Apéndice B. Some Favorite Custom Visuals** | 1 semana | 354–366 |
| **About the Author** | Cierre | 367 |
| **Total** | **19.5 semanas** | |
