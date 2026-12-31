# Temario Completo: Aprendiendo Java (Introducción a la programación del mundo real con Java), 6.ª edición

> **Fuente:** *Learning Java: An Introduction to Real-World Programming with Java*, 6.ª edición (Marc Loy, Patrick Niemeyer y Daniel Leuck, O'Reilly, agosto de 2023), 552 páginas en el PDF. El temario sigue la estructura de marcadores (índice) del PDF; los títulos están redactados en español con mis propias palabras. Las palabras reservadas, clases, APIs y herramientas de Java (`try`, `Thread`, `HashMap`, `CLASSPATH`, `jar`, etc.) se mantienen en inglés porque así se usan en el código.
>
> **Pág. PDF** indica la página del archivo PDF donde empieza cada capítulo. **No coincide con la numeración impresa:** en las páginas 334 y 467 del PDF se ve impreso el 312 y el 445, es decir, la impresa equivale a la del PDF menos 22 en el cuerpo del libro.
>
> **Agrupación en partes:** el libro **no** está dividido en partes. Las 5 partes de este temario son una agrupación mía para dar secuencia de estudio.
>
> **Relación con tu ruta de cursos (inferencia mía):** es un curso de programación orientada a objetos con Java, independiente del roadmap DA+BI. Presupone poca experiencia previa, por lo que encaja después de un curso de lógica de programación.

---

## 1. Mapa de Ruta (Diagrama en Texto Plano)

```text
[JAVA — del lenguaje a las aplicaciones]
        │
        ▼
╔═ PARTE A · INTRODUCCIÓN Y PRIMER CONTACTO ═╗
  [Cap. 1  Un lenguaje moderno]
        ▼
  [Cap. 2  Una primera aplicación]
        ▼
  [Cap. 3  Las herramientas del oficio]
╚════════════════════════════════════════════╝
        │
        ▼
╔═ PARTE B · EL LENGUAJE Y LA ORIENTACIÓN A OBJETOS ═╗
  [Cap. 4  El lenguaje Java]
        ▼
  [Cap. 5  Objetos en Java]
        ▼
  [Cap. 6  Manejo de errores]
        ▼
  [Cap. 7  Colecciones y genéricos]
╚════════════════════════════════════════════════════╝
        │
        ▼
╔═ PARTE C · UTILIDADES, CONCURRENCIA, E/S Y FUNCIONAL ═╗
  [Cap. 8  Texto y utilidades básicas]
        ▼
  [Cap. 9  Hilos (threads)]
        ▼
  [Cap. 10 Entrada y salida de archivos]
        ▼
  [Cap. 11 Enfoques funcionales en Java]
╚═══════════════════════════════════════════════════════╝
        │
        ▼
╔═ PARTE D · APLICACIONES ═╗
  [Cap. 12 Aplicaciones de escritorio]
        ▼
  [Cap. 13 Programación de red en Java]
╚══════════════════════════╝
        │
        ▼
╔═ PARTE E · APÉNDICES ═╗
  [Apéndice A  Ejemplos de código e IntelliJ IDEA]
  [Apéndice B  Respuestas a los ejercicios]
  [Glosario]
╚═══════════════════════╝
```

---

## 2. Índice Decimal Completo

### Material preliminar
* **0.1** Prefacio *(pág. PDF 15)*
  * **0.1.1** A quién va dirigido el libro
  * **0.1.2** Novedades
    * **0.1.2.1** Novedades de esta edición (Java 15, 16, 17, 18, 19, 20 y 21)
  * **0.1.3** Cómo usar este libro
  * **0.1.4** Recursos en línea
  * **0.1.5** Convenciones usadas en el libro
  * **0.1.6** Uso del código de ejemplo

---

# PARTE A — INTRODUCCIÓN Y PRIMER CONTACTO

### Capítulo 1: UN LENGUAJE MODERNO *(pág. PDF 23)*
* **1.1** La llegada de Java
  * **1.1.1** Los orígenes de Java
  * **1.1.2** Crecimiento del lenguaje
* **1.2** Una máquina virtual
* **1.3** Java comparado con otros lenguajes
* **1.4** Seguridad del diseño
  * **1.4.1** Simplificar, simplificar, simplificar…
  * **1.4.2** Seguridad de tipos y enlace de métodos
  * **1.4.3** Desarrollo incremental
  * **1.4.4** Gestión dinámica de memoria
  * **1.4.5** Manejo de errores
  * **1.4.6** Hilos
  * **1.4.7** Escalabilidad
* **1.5** Seguridad de la implementación
  * **1.5.1** El verificador (verifier)
  * **1.5.2** Cargadores de clases (class loaders)
* **1.6** Seguridad a nivel de aplicación y de usuario
* **1.7** Una hoja de ruta de Java
  * **1.7.1** El pasado: de Java 1.0 a Java 20
  * **1.7.2** El presente: Java 21
  * **1.7.3** El futuro
* **1.8** Ejercicios

### Capítulo 2: UNA PRIMERA APLICACIÓN *(pág. PDF 49)*
* **2.1** Herramientas y entorno de Java
  * **2.1.1** Instalar el JDK
  * **2.1.2** Instalar IntelliJ IDEA y crear un proyecto
  * **2.1.3** Ejecutar el proyecto
  * **2.1.4** Obtener los ejemplos
* **2.2** HelloJava
  * **2.2.1** Clases
  * **2.2.2** El método `main()`
  * **2.2.3** Clases y objetos
  * **2.2.4** Variables y tipos de clase
  * **2.2.5** HelloComponent
  * **2.2.6** Herencia
  * **2.2.7** La clase `JComponent`
  * **2.2.8** Relaciones y señalar con el dedo
  * **2.2.9** Paquetes e importaciones
  * **2.2.10** El método `paintComponent()`
* **2.3** HelloJava2: la secuela
  * **2.3.1** Variables de instancia
  * **2.3.2** Constructores
  * **2.3.3** Eventos
  * **2.3.4** El método `repaint()`
  * **2.3.5** Interfaces
* **2.4** Adiós y hasta luego
  * **2.4.1** Preguntas de repaso
  * **2.4.2** Ejercicios de código

### Capítulo 3: LAS HERRAMIENTAS DEL OFICIO *(pág. PDF 87)*
* **3.1** El entorno del JDK
* **3.2** La máquina virtual de Java (Java VM)
* **3.3** Ejecutar aplicaciones Java
  * **3.3.1** Propiedades del sistema
* **3.4** El classpath
  * **3.4.1** `CLASSPATH` en Unix y macOS
  * **3.4.2** `CLASSPATH` en Windows
  * **3.4.3** Comodines en `CLASSPATH`
  * **3.4.4** Módulos
* **3.5** El compilador de Java
* **3.6** Probar Java
* **3.7** Archivos JAR
  * **3.7.1** La utilidad `jar`
* **3.8** Cierre de las herramientas
  * **3.8.1** Preguntas de repaso
  * **3.8.2** Ejercicios de código
  * **3.8.3** Ejercicios de código avanzados

---

# PARTE B — EL LENGUAJE Y LA ORIENTACIÓN A OBJETOS

### Capítulo 4: EL LENGUAJE JAVA *(pág. PDF 107)*
* **4.1** Codificación de texto
* **4.2** Comentarios
  * **4.2.1** Comentarios Javadoc
  * **4.2.2** Anotaciones
* **4.3** Variables y constantes
* **4.4** Tipos
  * **4.4.1** Tipos primitivos
  * **4.4.2** Tipos de referencia
  * **4.4.3** Una nota sobre las cadenas (`String`)
* **4.5** Sentencias y expresiones
  * **4.5.1** Sentencias
  * **4.5.2** Expresiones
* **4.6** Arreglos
  * **4.6.1** Tipos de arreglo
  * **4.6.2** Creación e inicialización de arreglos
  * **4.6.3** Uso de arreglos
  * **4.6.4** Arreglos anónimos
  * **4.6.5** Arreglos multidimensionales
* **4.7** ¡Tipos, clases y arreglos: madre mía!
  * **4.7.1** Preguntas de repaso
  * **4.7.2** Ejercicios de código
  * **4.7.3** Ejercicios avanzados

### Capítulo 5: OBJETOS EN JAVA *(pág. PDF 155)*
* **5.1** Clases
  * **5.1.1** Declarar e instanciar clases
  * **5.1.2** Acceder a campos y métodos
  * **5.1.3** Miembros estáticos
* **5.2** Métodos
  * **5.2.1** Variables locales
  * **5.2.2** Ocultamiento (shadowing)
  * **5.2.3** Métodos estáticos
  * **5.2.4** Inicializar variables locales
  * **5.2.5** Paso de argumentos y referencias
  * **5.2.6** Clases envoltorio de tipos primitivos (wrappers)
  * **5.2.7** Sobrecarga de métodos
* **5.3** Creación de objetos
  * **5.3.1** Constructores
  * **5.3.2** Trabajar con constructores sobrecargados
* **5.4** Destrucción de objetos
  * **5.4.1** Recolección de basura (garbage collection)
* **5.5** Paquetes
  * **5.5.1** Importar clases
  * **5.5.2** Paquetes propios
  * **5.5.3** Visibilidad y acceso de los miembros
  * **5.5.4** Compilar con paquetes
* **5.6** Diseño avanzado de clases
  * **5.6.1** Subclases y herencia
  * **5.6.2** Clases y métodos abstractos
  * **5.6.3** Interfaces
  * **5.6.4** Clases internas
  * **5.6.5** Clases internas anónimas
* **5.7** Organizar el contenido y prepararse para los fallos
  * **5.7.1** Preguntas de repaso
  * **5.7.2** Ejercicios de código
  * **5.7.3** Ejercicios avanzados

### Capítulo 6: MANEJO DE ERRORES *(pág. PDF 209)*
* **6.1** Excepciones
  * **6.1.1** Excepciones y clases de error
  * **6.1.2** Manejo de excepciones
  * **6.1.3** Propagación (bubbling up)
  * **6.1.4** Trazas de pila (stack traces)
  * **6.1.5** Excepciones comprobadas y no comprobadas
  * **6.1.6** Lanzar excepciones
  * **6.1.7** La expansión del `try` (try creep)
  * **6.1.8** La cláusula `finally`
  * **6.1.9** `try` con recursos (try-with-resources)
  * **6.1.10** Problemas de rendimiento
* **6.2** Aserciones
  * **6.2.1** Habilitar y deshabilitar las aserciones
  * **6.2.2** Uso de las aserciones
* **6.3** Excepciones del mundo real
  * **6.3.1** Preguntas de repaso
  * **6.3.2** Ejercicios de código
  * **6.3.3** Ejercicios avanzados

### Capítulo 7: COLECCIONES Y GENÉRICOS *(pág. PDF 233)*
* **7.1** Colecciones
  * **7.1.1** La interfaz `Collection`
  * **7.1.2** Tipos de colección
  * **7.1.3** La interfaz `Map`
* **7.2** Limitaciones de los tipos
  * **7.2.1** Contenedores: construir una mejor ratonera
  * **7.2.2** ¿Se pueden arreglar los contenedores?
* **7.3** Llegan los genéricos
  * **7.3.1** Hablar de tipos
* **7.4** «No existe la cuchara»
  * **7.4.1** Borrado de tipos (erasure)
  * **7.4.2** Tipos sin parametrizar (raw types)
* **7.5** Relaciones entre tipos parametrizados
  * **7.5.1** ¿Por qué una `List<Date>` no es una `List<Object>`?
* **7.6** Conversiones (casts)
  * **7.6.1** Convertir entre colecciones y arreglos
  * **7.6.2** `Iterator`
* **7.7** Una mirada de cerca: el método `sort()`
* **7.8** Aplicación: árboles en el campo
* **7.9** Funciones útiles
  * **7.9.1** Preguntas de repaso
  * **7.9.2** Ejercicios de código
  * **7.9.3** Ejercicios avanzados

---

# PARTE C — UTILIDADES, CONCURRENCIA, E/S Y FUNCIONAL

### Capítulo 8: TEXTO Y UTILIDADES BÁSICAS *(pág. PDF 259)*
* **8.1** Cadenas (`String`)
  * **8.1.1** Construir cadenas
  * **8.1.2** Cadenas a partir de otros objetos
  * **8.1.3** Comparar cadenas
  * **8.1.4** Búsqueda
  * **8.1.5** Resumen de métodos de `String`
* **8.2** Obtener datos a partir de cadenas
  * **8.2.1** Interpretar números primitivos
  * **8.2.2** Dividir texto en tokens
* **8.3** Expresiones regulares
  * **8.3.1** Notación de expresiones regulares
  * **8.3.2** La API `java.util.regex`
* **8.4** Utilidades matemáticas
  * **8.4.1** La clase `java.lang.Math`
  * **8.4.2** Números grandes y de precisión arbitraria
* **8.5** Fechas y horas
  * **8.5.1** Fechas y horas locales
  * **8.5.2** Comparar y manipular fechas y horas
  * **8.5.3** Zonas horarias
  * **8.5.4** Interpretar y formatear fechas y horas
  * **8.5.5** Formatear fechas y horas
  * **8.5.6** Marcas de tiempo (timestamps)
* **8.6** Otras utilidades útiles
  * **8.6.1** Preguntas de repaso
  * **8.6.2** Ejercicios de código

### Capítulo 9: HILOS (THREADS) *(pág. PDF 295)*
* **9.1** Introducción a los hilos
  * **9.1.1** La clase `Thread` y la interfaz `Runnable`
  * **9.1.2** Controlar hilos
  * **9.1.3** Revisar la animación con hilos
* **9.2** La muerte de un hilo
* **9.3** Hilos virtuales (virtual threads)
  * **9.3.1** Un desvío sobre las funciones en vista previa (preview)
  * **9.3.2** Una comparación rápida
* **9.4** Sincronización
  * **9.4.1** Serializar el acceso a métodos
  * **9.4.2** Acceder a variables de clase y de instancia desde varios hilos
* **9.5** Planificación y prioridad
  * **9.5.1** Estado de un hilo
  * **9.5.2** Reparto de tiempo (time-slicing)
  * **9.5.3** Prioridades
* **9.6** Rendimiento de los hilos
  * **9.6.1** El costo de la sincronización
  * **9.6.2** Consumo de recursos de los hilos
  * **9.6.3** Rendimiento de los hilos virtuales
* **9.7** Utilidades de concurrencia
  * **9.7.1** Mejorar nuestra demostración de la cola
  * **9.7.2** Concurrencia estructurada (structured concurrency)
* **9.8** Tantos hilos de los que tirar
  * **9.8.1** Preguntas de repaso
  * **9.8.2** Ejercicios de código

### Capítulo 10: ENTRADA Y SALIDA DE ARCHIVOS *(pág. PDF 333)*
* **10.1** Flujos (streams)
  * **10.1.1** E/S básica
  * **10.1.2** Flujos de caracteres
  * **10.1.3** Envoltorios de flujos (stream wrappers)
  * **10.1.4** La clase `java.io.File`
  * **10.1.5** Flujos de archivos
  * **10.1.6** `RandomAccessFile`
* **10.2** La nueva API de archivos de E/S (NIO)
  * **10.2.1** `FileSystem` y `Path`
  * **10.2.2** Operaciones de archivos con NIO
* **10.3** El paquete NIO
  * **10.3.1** E/S asíncrona
  * **10.3.2** Rendimiento
  * **10.3.3** Archivos mapeados y bloqueados
  * **10.3.4** Canales (channels)
  * **10.3.5** Buffers
  * **10.3.6** Codificadores y decodificadores de caracteres
  * **10.3.7** `FileChannel`
  * **10.3.8** Ejemplo de `FileChannel`
* **10.4** Cierre: `wrap()` up
  * **10.4.1** Preguntas de repaso
  * **10.4.2** Ejercicios de código
  * **10.4.3** Ejercicios avanzados

### Capítulo 11: ENFOQUES FUNCIONALES EN JAVA *(pág. PDF 375)*
* **11.1** Funciones 101
* **11.2** Lambdas
  * **11.2.1** Expresiones lambda
  * **11.2.2** Interfaces funcionales
  * **11.2.3** Referencias a métodos
  * **11.2.4** Lambdas prácticas: ordenar
* **11.3** Flujos de datos (streams)
  * **11.3.1** Fuentes y operaciones
  * **11.3.2** Filtrar flujos
  * **11.3.3** Transformar (map) flujos
  * **11.3.4** Aplanar con `flatMap`
  * **11.3.5** Reducir y recolectar
* **11.4** Usar lambdas directamente
* **11.5** Próximos pasos
  * **11.5.1** Preguntas de repaso
  * **11.5.2** Ejercicios de código
  * **11.5.3** Ejercicios avanzados

---

# PARTE D — APLICACIONES

### Capítulo 12: APLICACIONES DE ESCRITORIO *(pág. PDF 403)*
* **12.1** Botones, deslizadores y campos de texto: ¡madre mía!
  * **12.1.1** Jerarquías de componentes
  * **12.1.2** Arquitectura Modelo-Vista-Controlador
  * **12.1.3** Etiquetas y botones
  * **12.1.4** Componentes de texto
  * **12.1.5** Otros componentes
* **12.2** Contenedores y disposiciones (layouts)
  * **12.2.1** Marcos y ventanas
  * **12.2.2** `JPanel`
  * **12.2.3** Gestores de disposición (layout managers)
* **12.3** Eventos
  * **12.3.1** Eventos de ratón
  * **12.3.2** Eventos de acción
  * **12.3.3** Eventos de cambio
  * **12.3.4** Otros eventos
* **12.4** Consideraciones sobre hilos
  * **12.4.1** `SwingUtilities` y actualización de componentes
  * **12.4.2** Temporizadores
* **12.5** Pero aún hay más
  * **12.5.1** Menús
  * **12.5.2** Diálogos modales y ventanas emergentes
* **12.6** Interfaz de usuario y experiencia de usuario
  * **12.6.1** Preguntas de repaso
  * **12.6.2** Ejercicios de código
  * **12.6.3** Ejercicios avanzados

### Capítulo 13: PROGRAMACIÓN DE RED EN JAVA *(pág. PDF 457)*
* **13.1** Localizadores uniformes de recursos (URL)
* **13.2** La clase `URL`
  * **13.2.1** Datos como flujo
  * **13.2.2** Obtener el contenido como objeto
  * **13.2.3** Gestionar conexiones
* **13.3** Comunicarse con aplicaciones web
  * **13.3.1** Usar el método GET
  * **13.3.2** Usar el método POST
  * **13.3.3** `HttpURLConnection`
  * **13.3.4** SSL y comunicaciones web seguras
* **13.4** Programación de red
* **13.5** Sockets
  * **13.5.1** Clientes y servidores
  * **13.5.2** El cliente DateAtHost
  * **13.5.3** Un juego distribuido
* **13.6** Mucho más por explorar
  * **13.6.1** Preguntas de repaso
  * **13.6.2** Ejercicios de código
  * **13.6.3** Ejercicios avanzados

---

# PARTE E — APÉNDICES

### Apéndice A: EJEMPLOS DE CÓDIGO E INTELLIJ IDEA *(pág. PDF 489)*
* **A.1** Obtener los ejemplos de código principales
* **A.2** Importar los ejemplos

### Apéndice B: RESPUESTAS A LOS EJERCICIOS *(pág. PDF 495)*
* **B.1** Capítulo 1: un lenguaje moderno
* **B.2** Capítulo 2: una primera aplicación (ejercicios de código)
* **B.3** Capítulo 3: las herramientas del oficio (ejercicios de código)
* **B.4** Capítulo 4: el lenguaje Java (ejercicios de código y avanzados)
* **B.5** Capítulo 5: objetos en Java (ejercicios de código y avanzados)
* **B.6** Capítulo 6: manejo de errores (ejercicios de código y avanzados)
* **B.7** Capítulo 7: colecciones y genéricos (ejercicios de código y avanzados)
* **B.8** Capítulo 8: texto y utilidades básicas (ejercicios de código)
* **B.9** Capítulo 9: hilos (ejercicios de código)
* **B.10** Capítulo 10: entrada y salida de archivos (ejercicios de código y avanzados)
* **B.11** Capítulo 11: enfoques funcionales en Java (ejercicios de código y avanzados)
* **B.12** Capítulo 12: aplicaciones de escritorio (ejercicios de código y avanzados)
* **B.13** Capítulo 13: programación de red en Java (ejercicios de código y avanzados)

### Material final
* **C.1** Glosario *(pág. PDF 517)*

---

## 3. Propuesta de ritmo (mía, no viene del libro)

| Parte | Capítulos | Duración sugerida | Práctica sugerida |
|---|---|---|---|
| **A. Introducción** | 1–3 | 4 semanas | Instalar el JDK y un IDE, compilar y ejecutar un programa por consola y empaquetarlo en un JAR. |
| **B. Lenguaje y objetos** | 4–7 | 11 semanas | Modelar un dominio simple (por ejemplo, una biblioteca) con clases, herencia, excepciones y colecciones genéricas. |
| **C. Utilidades, hilos, E/S y funcional** | 8–11 | 10 semanas | Leer un archivo de datos, procesarlo con streams y lambdas y escribir un informe en otro archivo. |
| **D. Aplicaciones** | 12–13 | 6 semanas | Crear una pequeña ventana con Swing y un cliente/servidor sencillo por sockets. |

Total aproximado: **~31 semanas** a ritmo de 5–8 h/semana. Los ejercicios de cada capítulo cuentan con respuestas en el Apéndice B, lo que ayuda a la autoevaluación. Para un curso introductorio, las Partes A y B, más los capítulos 8, 10 y 11, son el núcleo; los capítulos 9, 12 y 13 pueden quedar como opcionales.

---

## 4. Notas de fidelidad (qué es verificado y qué es inferido)

1. **Fuente de la estructura:** este PDF trae **marcadores integrados** con los 13 capítulos, los 2 apéndices y todos sus subapartados; los niveles de jerarquía vienen del archivo, no de mi inferencia. Incluí todas las secciones. No incluí el índice alfabético (PDF pág. 531), el apartado de autores y colofón, ni la tabla de contenido, los agradecimientos y los datos de contacto del prefacio. El glosario figura en los marcadores sin subapartados.
2. **Páginas PDF, no impresas:** las páginas indicadas son las del archivo PDF (552 en total). La numeración impresa equivale a la del PDF menos 22, comprobado solo en las páginas 334 y 467; no la verifiqué en el resto del libro.
3. **Páginas con poco texto:** 10 páginas tenían muy poco texto extraíble. Las revisé en una hoja de contacto de baja resolución: la 1 es la portada, la 3 la portadilla, las páginas 14, 86, 208, 232, 332 y 488 se ven en blanco, y las 334 y 467 son diagramas de página completa (la jerarquía de clases de `java.io` y las clases e interfaces principales de `java.net`). Por ser de baja resolución, no puedo descartar un detalle pequeño en las páginas en blanco.
4. **Alcance de la lectura:** solo leí los marcadores, la página de créditos y las páginas con poco texto. **No leí el contenido interno de los capítulos**, por lo que este temario describe qué cubre el libro, no el detalle de cada sección.
5. **Vigencia:** es la 6.ª edición (agosto de 2023), que cubre hasta Java 21. Java publica una versión cada seis meses, y el libro presenta como «vista previa» funciones (por ejemplo, hilos virtuales y concurrencia estructurada en el capítulo 9) cuyo estado puede haber cambiado; verifica la vigencia antes de basar un curso en él.
6. **Derechos de autor:** la página de créditos dice «Copyright © 2023 Marc Loy. All rights reserved.» (O'Reilly). Los títulos están redactados con mis palabras, pero si vas a **publicar** este temario o usarlo en un curso comercial, conviene que verifiques que no infrinja los términos de uso. Esto no es asesoría legal.
7. **Las partes, las duraciones, las prácticas y la relación con tu ruta de cursos** son decisiones o inferencias mías; no vienen del libro.
