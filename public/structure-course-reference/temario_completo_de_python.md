# Python 3.X: Roadmap Completo (Learning Python 6th Ed. + roadmap.sh)

> **Propósito:** Guía estructurada y autoguiada diseñada para documentación estática (**MkDocs** / **Astro**), cubriendo desde los fundamentos internos del lenguaje hasta programación orientada a objetos, excepciones, temas avanzados y expansión moderna hacia datos, CLI, APIs y automatización.

---

## 1. Mapa de Ruta (Diagrama en Texto Plano)

```text
[PYTHON 3.X — Learning Python 6th Ed. (Mark Lutz, ISBN 978-1-098-17130-8) + Expansión roadmap.sh]
        │
        ▼
[Unidad I: Empezando con Python (Getting Started) — 2 semanas]
        │
        ▼
[Unidad II: Tipos y Operaciones (Types and Operations) — 4 semanas]
        │
        ▼
[Unidad III: Sentencias y Sintaxis (Statements and Syntax) — 3 semanas]
        │
        ▼
[Unidad IV: Funciones y Generadores (Functions and Generators) — 4 semanas]
        │
        ▼
[Unidad V: Módulos y Paquetes (Modules and Packages) — 2 semanas]
        │
        ▼
[Unidad VI: Clases y POO (Classes and OOP) — 4 semanas]
        │
        ▼
[Unidad VII: Excepciones y Herramientas (Exceptions and Tools) — 2 semanas]
        │
        ▼
[Unidad VIII: Temas Avanzados del Lenguaje (Advanced Topics) — 4 semanas]
        │
        ▼
[Unidad IX: Expansión Roadmap Moderno (Entorno, CLI, SQLite, APIs, Testing y Datos) — 3–4 semanas]
```

---

## 2. Índice Decimal Completo

### Unidad I: EMPEZANDO CON PYTHON *(Duración: 2 semanas)*
* **1.1** Una sesión de preguntas y respuestas sobre Python
  * **1.1.1** ¿Por qué se usa Python? Calidad del software y productividad del desarrollador
  * **1.1.2** Portabilidad, librerías de soporte, integración de componentes y Python 3.X moderno
  * **1.1.3** ¿Es Python un lenguaje de "scripting"? Usos reales y perfil del lenguaje
  * **1.1.4** Limitaciones técnicas (velocidad de ejecución) y cómo se mitigan
* **1.2** Cómo ejecuta programas Python
  * **1.2.1** Introducción al intérprete de Python
  * **1.2.2** Modelo de ejecución de programas
    * **1.2.2.1** Código fuente (`.py`) y compilación a *bytecode* (`.pyc`, `__pycache__`)
    * **1.2.2.2** La Python Virtual Machine (PVM)
  * **1.2.3** Variaciones del modelo de ejecución: CPython, PyPy, Jython, IronPython, frozen binaries y compilación JIT
* **1.3** Cómo ejecutar programas
  * **1.3.1** El prompt interactivo (REPL) y pruebas rápidas
  * **1.3.2** Archivos de programa y líneas de comando del sistema
  * **1.3.3** `import` y `reload` de módulos (atributos, `dir`, `exec`)
  * **1.3.4** IDEs y editores de código (VS Code, IDLE y alternativas)
  * **1.3.5** Configuración limpia en Windows, macOS y Linux (`PATH`, `python` vs `python3`, entornos virtuales `venv`)

### Unidad II: TIPOS Y OPERACIONES *(Duración: 4 semanas)*
* **2.1** Introducción a los tipos de objetos de Python
  * **2.1.1** Jerarquía conceptual de Python (programas, módulos, sentencias, expresiones, objetos)
  * **2.1.2** Por qué usar tipos integrados (*built-in types*)
  * **2.1.3** Resumen de los tipos principales: números, cadenas, listas, diccionarios, tuplas, archivos y conjuntos
* **2.2** Tipos numéricos
  * **2.2.1** Literales y tipos numéricos (`int`, `float`, `complex`, hex/oct/bin)
  * **2.2.2** Operadores de expresión y precedencia
  * **2.2.3** Enteros de precisión arbitraria, punto flotante y divisiones (`/` vs `//` vs `%`)
  * **2.2.4** Operadores bit a bit y herramientas numéricas (`math`, `random`)
  * **2.2.5** Otros tipos numéricos: `Decimal`, `Fraction`, `bool` y `set` (introducción)
* **2.3** El interludio del tipado dinámico
  * **2.3.1** El caso de las variables ausentes: objetos vs. referencias
  * **2.3.2** Recolección de basura (*garbage collection*) y conteo de referencias
  * **2.3.3** Referencias compartidas y mutaciones *in-place*
  * **2.3.4** Igualdad de valor vs. igualdad de identidad (`==` vs. `is`) y caché de objetos pequeños
* **2.4** Fundamentos de cadenas (`str`)
  * **2.4.1** Literales de cadena (comillas simples, dobles, triples, *raw strings* y secuencias de escape)
  * **2.4.2** Operaciones de secuencia: concatenación, repetición, indexación y *slicing* (incluyendo pasos)
  * **2.4.3** Inmutabilidad y métodos de cadena (`find`, `replace`, `split`, `join`, `strip`, `lower`, etc.)
  * **2.4.4** Formateo de cadenas: `%`, método `.format()` y *f-strings* modernos
* **2.5** Listas y diccionarios
  * **2.5.1** Listas (`list`): mutabilidad, operaciones de secuencia, métodos (`append`, `extend`, `pop`, `sort`, `reverse`) y *slicing* con asignación
  * **2.5.2** Diccionarios (`dict`): mapeos clave-valor, anidamiento, métodos (`.get()`, `.keys()`, `.values()`, `.items()`, `.update()`), comprensión de diccionarios y notas de orden de inserción
* **2.6** Tuplas, archivos y todo lo demás
  * **2.6.1** Tuplas (`tuple`): inmutabilidad, desempaquetado (*unpacking*), `namedtuple`
  * **2.6.2** Archivos: `open`, modos de apertura, lectura/escritura, cierre y gestor de contexto `with`
  * **2.6.3** Serialización básica: `json`, `csv`, `pickle` y `struct`
  * **2.6.4** Referencias vs. copias (`copy.copy`, `copy.deepcopy`), comparaciones, booleanos y `None`

### Unidad III: SENTENCIAS Y SINTAXIS *(Duración: 3 semanas)*
* **3.1** Introducción a las sentencias de Python
  * **3.1.1** Tabla general de sentencias de Python
  * **3.1.2** Reglas de sintaxis, bloques por indentación y continuación de líneas
  * **3.1.3** Convenciones de estilo y buenas prácticas (PEP 8)
* **3.2** Asignaciones, expresiones e impresiones
  * **3.2.1** Formas de asignación: básica, tuplas, listas, secuencias, desempaquetado extendido (`*`), múltiple y aumentada (`+=`)
  * **3.2.2** Sentencias de expresión y efectos secundarios
  * **3.2.3** Operaciones de impresión (`print`: `sep`, `end`, `file`, `flush`) y redirección de flujos
* **3.3** Pruebas `if` y reglas de sintaxis
  * **3.3.1** Ramificación `if / elif / else` y diccionarios como reemplazo de *switch*
  * **3.3.2** Valores *truthy* y *falsy*, operadores lógicos (`and`, `or`, `not`) y evaluación en cortocircuito
  * **3.3.3** Expresión condicional ternaria (`A if X else B`)
  * **3.3.4** Coincidencia de patrones estructurales (`match / case`, Python 3.10+)
* **3.4** Bucles `while` y `for`
  * **3.4.1** Bucle `while` y control de flujo (`break`, `continue`, `pass`, `else`)
  * **3.4.2** Bucle `for` y desempaquetado de tuplas en encabezados
  * **3.4.3** Técnicas de iteración: `range()`, `enumerate()`, `zip()` y `map()`
* **3.5** Iteraciones y comprensiones
  * **3.5.1** El protocolo de iteración: iterables, iteradores, `iter()`, `next()` y `StopIteration`
  * **3.5.2** Comprensiones de listas (*list comprehensions*) simples, con filtros y anidadas
  * **3.5.3** Comprensiones de diccionarios y conjuntos
* **3.6** La documentación de Python
  * **3.6.1** Comentarios `#`, función `dir()` y *docstrings* (`__doc__`)
  * **3.6.2** Función `help()` y PyDoc

### Unidad IV: FUNCIONES Y GENERADORES *(Duración: 4 semanas)*
* **4.1** Fundamentos de funciones
  * **4.1.1** ¿Por qué usar funciones? `def`, `return` y polimorfismo en Python
  * **4.1.2** Definición vs. llamada: objetos función de primera clase
* **4.2** Ámbitos (*Scopes*)
  * **4.2.1** La regla LEGB (Local, Enclosing, Global, Built-in)
  * **4.2.2** Sentencia `global` y cuándo evitarla
  * **4.2.3** Ámbitos anidados, *closures* (funciones fábrica) y sentencia `nonlocal`
* **4.3** Argumentos
  * **4.3.1** Paso de argumentos: asignación de referencias a objetos mutables e inmutables
  * **4.3.2** Modos de emparejamiento: posicionales, por palabra clave (*keyword*), valores por defecto (y trampa de mutables)
  * **4.3.3** Argumentos arbitrarios: `*args`, `**kwargs`, desempaquetado en llamadas
  * **4.3.4** Argumentos solo-keyword (`*`) y solo-posicionales (`/`)
* **4.4** Temas avanzados de funciones
  * **4.4.1** Diseño de funciones: acoplamiento, cohesión y recursión
  * **4.4.2** Atributos de función, anotaciones de función y postura de *type hinting*
  * **4.4.3** Funciones anónimas (`lambda`)
  * **4.4.4** Herramientas de programación funcional: `map`, `filter` y `functools.reduce`
* **4.5** Comprensiones y generaciones
  * **4.5.1** Funciones generadoras (`yield`, `yield from`) y estado suspendido
  * **4.5.2** Expresiones generadoras y eficiencia de memoria (evaluación perezosa)
  * **4.5.3** Comparativa de rendimiento e iteración: bucles `for`, comprensiones, `map` y generadores

### Unidad V: MÓDULOS Y PAQUETES *(Duración: 2 semanas)*
* **5.1** Módulos: el panorama general
  * **5.1.1** ¿Por qué usar módulos? Organización y espacios de nombres (*namespaces*)
  * **5.1.2** Cómo funcionan las importaciones: búsqueda en `sys.path`, compilación y ejecución única
* **5.2** Fundamentos de codificación de módulos
  * **5.2.1** Creación de módulos, `import` vs `from`, `as` y ocultamiento de nombres (`_X`, `__all__`)
  * **5.2.2** Uso dual: `__name__ == "__main__"` para scripts ejecutables vs. librerías
* **5.3** Paquetes de módulos
  * **5.3.1** Estructura de paquetes, `__init__.py` y *namespace packages*
  * **5.3.2** Importaciones relativas y absolutas
* **5.4** Temas avanzados de módulos
  * **5.4.1** Recarga de módulos (`importlib.reload`) y carga dinámica por cadena
  * **5.4.2** Gestión de dependencias (`pip`, `requirements.txt`, `pyproject.toml`)

### Unidad VI: CLASES Y POO *(Duración: 4 semanas)*
* **6.1** POO: el panorama general
  * **6.1.1** ¿Por qué usar clases? Árboles de herencia, instancias y atributos
  * **6.1.2** Polimorfismo y reutilización mediante clases
* **6.2** Fundamentos de codificación de clases
  * **6.2.1** `class`, instancias, atributos de clase vs. de instancia y el parámetro `self`
  * **6.2.2** El constructor `__init__` y personalización de comportamiento en subclases
  * **6.2.3** Sobrecarga básica de operadores y visualización (`__repr__`, `__str__`)
* **6.3** Detalles de codificación de clases
  * **6.3.1** Métodos, llamadas ligadas vs. no ligadas y `super()`
  * **6.3.2** Herencia, espacios de nombres y árboles de búsqueda de atributos
  * **6.3.3** Clases abstractas (`abc.ABC`, `@abstractmethod`)
* **6.4** Sobrecarga de operadores (*Dunder Methods*)
  * **6.4.1** Indexación y rebanado: `__getitem__`, `__setitem__`, `__len__`
  * **6.4.2** Iteradores personalizados: `__iter__`, `__next__`, `__contains__`
  * **6.4.3** Acceso a atributos: `__getattr__`, `__getattribute__`, `__setattr__`
  * **6.4.4** Comparaciones, aritmética y invocación: `__eq__`, `__lt__`, `__add__`, `__call__`, `__del__`
* **6.5** Diseño con clases
  * **6.5.1** Composición vs. herencia (patrón delegación)
  * **6.5.2** Seudoatributos privados (`__x` *name mangling*) y mixins
  * **6.5.3** Herencia múltiple y orden de resolución de métodos (MRO)
* **6.6** Temas avanzados de clases
  * **6.6.1** Subclasificación de tipos integrados
  * **6.6.2** Métodos estáticos y de clase (`@staticmethod`, `@classmethod`)
  * **6.6.3** Decoradores de funciones y clases (introducción) y `slots` (`__slots__`)
  * **6.6.4** Clases de datos modernas (`@dataclass`)

### Unidad VII: EXCEPCIONES Y HERRAMIENTAS *(Duración: 2 semanas)*
* **7.1** Fundamentos de excepciones
  * **7.1.1** ¿Por qué usar excepciones? Separación de lógica normal y manejo de errores
  * **7.1.2** `try / except / else / finally`
  * **7.1.3** Lanzar excepciones (`raise`, `assert`) y gestores de contexto (`with / as`)
* **7.2** Detalles de codificación de excepciones
  * **7.2.1** Cláusulas `except` múltiples, vacías y captura de la instancia (`as e`)
  * **7.2.2** Encadenamiento de excepciones (`raise ... from ...`) y grupos de excepciones (`except*`)
* **7.3** Objetos excepción
  * **7.3.1** Jerarquía de excepciones integradas (`BaseException`, `Exception`, etc.)
  * **7.3.2** Excepciones personalizadas mediante subclases
* **7.4** Diseño con excepciones y depuración
  * **7.4.1** Anidamiento, propagación y errores comunes al capturar excepciones
  * **7.4.2** Depuración profesional (depurador de VS Code, `pdb`) y módulo `logging`

### Unidad VIII: TEMAS AVANZADOS DEL LENGUAJE *(Duración: 4 semanas)*
* **8.1** Unicode y cadenas de bytes
  * **8.1.1** `str` vs `bytes` vs `bytearray`
  * **8.1.2** Codificación y decodificación (`UTF-8`, `ASCII`, `latin-1`) y archivos de texto vs. binarios
* **8.2** Atributos gestionados (*Managed Attributes*)
  * **8.2.1** Propiedades (`property` y `@property`)
  * **8.2.2** Descriptores (`__get__`, `__set__`, `__delete__`)
  * **8.2.3** Validación dinámica con `__getattr__` y `__getattribute__`
* **8.3** Decoradores
  * **8.3.1** Decoradores de funciones y preservación de metadatos (`functools.wraps`)
  * **8.3.2** Decoradores con argumentos y decoradores de clases
  * **8.3.3** Casos prácticos: cronometraje, caché (`lru_cache`) y validación
* **8.4** Metaclases
  * **8.4.1** El modelo de tipos (`type` como fábrica de clases)
  * **8.4.2** Cuándo usar `__init_subclass__` vs. metaclases personalizadas

### Unidad IX: EXPANSIÓN ROADMAP MODERNO *(Duración: 3–4 semanas)*
* **9.1** Sistema de archivos y herramientas CLI
  * **9.1.1** `pathlib` (manejo moderno de rutas), `os` y `shutil`
  * **9.1.2** Construcción de utilidades de consola con `argparse`
* **9.2** Persistencia y bases de datos
  * **9.2.1** `sqlite3` de la librería estándar: conexión, cursores, CRUD y consultas parametrizadas
* **9.3** Consumo de APIs y red
  * **9.3.1** Peticiones HTTP (`urllib` / `requests`), códigos de estado y parsing de JSON
* **9.4** Calidad de código moderna
  * **9.4.1** *Type Hinting* en equipos reales (`typing`, `mypy`) vs. la postura de Mark Lutz
  * **9.4.2** Pruebas automatizadas con `pytest` y estructura profesional de proyecto
* **9.5** Puente hacia Datos y Automatización
  * **9.5.1** Panorama de `numpy`, `pandas`, `polars` y automatización de Excel (`openpyxl`)

---

<!--## 3. Análisis de Tiempos, Prácticas y Tareas

El núcleo de *Learning Python (6th Edition)* (Unidades I–VIII) suma **25 semanas**. Al integrar la **Unidad IX** (expansión del roadmap moderno) con ritmo autoguiado (~5–8 h/semana entre lectura y práctica), la ruta completa cubre **~28–29 semanas**.

| Unidad | Duración sugerida | Práctica de laboratorio sugerida | Tarea / entregable para el alumno |
|---|---|---|---|
| **I. Empezando con Python** | 2 semanas | Instalar Python 3.X, configurar `venv` en VS Code, probar el REPL y ejecutar un script con `import` y `reload`. | Script de diagnóstico del entorno (versión, `sys.path`, sistema operativo). |
| **II. Tipos y Operaciones** | 4 semanas | Experimentar con referencias compartidas (`is` vs `==`), *slicing* de cadenas, listas, diccionarios anidados y lectura/escritura de CSV/JSON con `with`. | Limpiador y normalizador de archivo de texto/CSV con reporte de métricas básicas. |
| **III. Sentencias y Sintaxis** | 3 semanas | Reescribir condicionales con `match/case`, practicar `enumerate`/`zip` y transformar bucles en comprensiones de lista, dict y set. | Validador interactivo de reglas de negocio y filtrado de registros por consola. |
| **IV. Funciones y Generadores** | 4 semanas | Construir *closures* respetando LEGB, probar `*args`/`**kwargs` y procesar un archivo grande con una función generadora (`yield`). | Motor modular de transformación de datos usando funciones puras y generadores. |
| **V. Módulos y Paquetes** | 2 semanas | Dividir un script largo en un paquete con `__init__.py`, importaciones relativas y bloque `__name__ == "__main__"`. | Paquete Python reutilizable con `requirements.txt` y documentación de uso. |
| **VI. Clases y POO** | 4 semanas | Modelar entidades con herencia y composición, implementar `__repr__`, `__eq__`, `__len__` y refactorizar modelos con `@dataclass`. | Sistema de gestión de inventario/facturación en consola usando POO. |
| **VII. Excepciones y Herramientas** | 2 semanas | Crear excepciones personalizadas, manejar errores con `try/except/else/finally`, reemplazar `print()` por `logging` y depurar con breakpoints. | Módulo resiliente que valida entradas, registra errores en un archivo `.log` y no colapsa ante datos corruptos. |
| **VIII. Temas Avanzados** | 4 semanas | Convertir bytes/texto UTF-8, proteger atributos con `@property` y escribir un decorador de cronometraje/caché con `functools.wraps`. | Librería pequeña de utilidades con propiedades validadas y decoradores reutilizables. |
| **IX. Expansión Roadmap Moderno** | 3–4 semanas | Construir una CLI con `pathlib` + `argparse` que limpie datos, los guarde en `SQLite` y tenga pruebas básicas en `pytest`. | Proyecto final integrador end-to-end con tests, *type hints* y `README` técnico. |

---

## 4. Propuesta de Evaluación Sin Backend (Costo $0 en Web Estática)

Para que tu audiencia **no se sienta sola** y pueda practicar tipo *W3Schools* sin que tengas que pagar servidores, montar un CRUD ni mantener APIs de IA, puedes resolver todo en el navegador del usuario (**100% estático**):

1. **Quizzes interactivos con puntuación en el cliente (JS/JSON):**
   * En **Astro** (o con un pequeño script en **MkDocs**), guardas las preguntas, opciones, respuestas correctas y explicaciones en un archivo `.json`.
   * El navegador calcula el puntaje al instante y muestra *por qué* cada opción es correcta o incorrecta (retroalimentación inmediata).
   * Puedes usar `localStorage` para que el alumno vea su progreso y su puntaje guardado aunque cierre la pestaña.
2. **Laboratorio Python real en el navegador (sin servidor):**
   * Integra **Pyodide** (CPython compilado a WebAssembly) directamente en una página estática.
   * El usuario escribe código Python, lo ejecuta en su propia memoria del navegador y comparas la salida con el resultado esperado para darle un *"¡Correcto!"* o una pista.
3. **Autoevaluación guiada con bloques desplegables:**
   * Usa `<details><summary>Ver solución y explicación</summary>...</details>` en Markdown (en MkDocs también funcionan los *admonitions* colapsables `??? tip`) debajo de cada laboratorio.
4. **Rúbricas y checklist descargables para proyectos:**
   * Para los entregables de cada unidad (CLI, paquete modular, sistema POO y Proyecto Final), incluye una **lista de verificación (rubric)** para que el estudiante valide su propio código.
5. **Comunidad opcional a costo $0:**
   * Puedes incrustar **Giscus** (comentarios basados en *GitHub Discussions*) al final de cada lección para que los alumnos compartan sus scripts, dudas y soluciones sin que tú mantengas una base de datos.-->