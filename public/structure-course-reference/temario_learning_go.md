# Temario Completo: Aprendiendo Go (Un enfoque idiomático para programar Go en el mundo real), 2.ª edición

> **Fuente:** *Learning Go: An Idiomatic Approach to Real-World Go Programming*, 2.ª edición (Jon Bodner, O'Reilly, enero de 2024), 718 páginas en el PDF. El temario sigue la estructura de marcadores (índice) del PDF; los títulos están redactados en español con mis propias palabras. Las palabras reservadas, funciones, paquetes y herramientas de Go (`go build`, `defer`, `goroutine`, `net/http`, `golangci-lint`, etc.) se mantienen en inglés porque así se usan en el código.
>
> **Pág. PDF** indica la página del archivo PDF donde empieza cada capítulo. **No coincide con la numeración impresa del libro.**
>
> **Agrupación en partes:** el libro **no** está dividido en partes. Las 5 partes de este temario son una agrupación mía para dar secuencia de estudio.
>
> **Público del libro (según su prefacio):** desarrolladores que ya programan en otro lenguaje y quieren aprender Go; no es un libro para quien nunca ha programado.
>
> **Relación con tu ruta de cursos (inferencia mía):** es un curso de un segundo lenguaje, posterior a uno de lógica de programación. Es independiente del roadmap DA+BI.

---

## 1. Mapa de Ruta (Diagrama en Texto Plano)

```text
[GO — del entorno a las aplicaciones concurrentes]
        │
        ▼
╔═ PARTE A · PRIMEROS PASOS Y TIPOS BÁSICOS ═╗
  [Cap. 1  Preparar el entorno de Go]
        ▼
  [Cap. 2  Tipos predeclarados y declaraciones]
        ▼
  [Cap. 3  Tipos compuestos]
        ▼
  [Cap. 4  Bloques, sombreado y estructuras de control]
╚═════════════════════════════════════════════╝
        │
        ▼
╔═ PARTE B · FUNCIONES, PUNTEROS Y TIPOS PROPIOS ═╗
  [Cap. 5  Funciones]
        ▼
  [Cap. 6  Punteros]
        ▼
  [Cap. 7  Tipos, métodos e interfaces]
        ▼
  [Cap. 8  Genéricos]
        ▼
  [Cap. 9  Errores]
╚═════════════════════════════════════════════════╝
        │
        ▼
╔═ PARTE C · ORGANIZAR Y MANTENER PROYECTOS ═╗
  [Cap. 10 Módulos, paquetes e importaciones]
        ▼
  [Cap. 11 Herramientas de Go]
╚════════════════════════════════════════════╝
        │
        ▼
╔═ PARTE D · CONCURRENCIA Y BIBLIOTECA ESTÁNDAR ═╗
  [Cap. 12 Concurrencia en Go]
        ▼
  [Cap. 13 La biblioteca estándar]
        ▼
  [Cap. 14 El contexto (context)]
╚════════════════════════════════════════════════╝
        │
        ▼
╔═ PARTE E · CALIDAD Y TEMAS AVANZADOS ═╗
  [Cap. 15 Escribir pruebas]
        ▼
  [Cap. 16 Aquí hay dragones: reflect, unsafe y cgo]
╚═══════════════════════════════════════╝
```

---

## 2. Índice Decimal Completo

### Material preliminar
* **0.1** Prefacio *(pág. PDF 8)*
  * **0.1.1** A quién va dirigido el libro
  * **0.1.2** Convenciones usadas en el libro
  * **0.1.3** Uso del código de ejemplo

---

# PARTE A — PRIMEROS PASOS Y TIPOS BÁSICOS

### Capítulo 1: PREPARAR EL ENTORNO DE GO *(pág. PDF 16)*
* **1.1** Instalar las herramientas de Go
  * **1.1.1** Solucionar problemas de la instalación
  * **1.1.2** Las herramientas de Go (Go tooling)
* **1.2** Tu primer programa en Go
  * **1.2.1** Crear un módulo de Go
  * **1.2.2** `go build`
  * **1.2.3** `go fmt`
  * **1.2.4** `go vet`
* **1.3** Elige tus herramientas
  * **1.3.1** Visual Studio Code
  * **1.3.2** GoLand
  * **1.3.3** El Go Playground
* **1.4** Makefiles
* **1.5** La promesa de compatibilidad de Go
* **1.6** Mantenerse al día
* **1.7** Ejercicios
* **1.8** Cierre

### Capítulo 2: TIPOS PREDECLARADOS Y DECLARACIONES *(pág. PDF 35)*
* **2.1** Los tipos predeclarados
  * **2.1.1** El valor cero (zero value)
  * **2.1.2** Literales
  * **2.1.3** Booleanos
  * **2.1.4** Tipos numéricos
  * **2.1.5** Un primer vistazo a las cadenas y las runas
  * **2.1.6** Conversión explícita de tipos
  * **2.1.7** Los literales no tienen tipo
* **2.2** `var` frente a `:=`
* **2.3** Usar `const`
* **2.4** Constantes con tipo y sin tipo
* **2.5** Variables sin usar
* **2.6** Nombrar variables y constantes
* **2.7** Ejercicios
* **2.8** Cierre

### Capítulo 3: TIPOS COMPUESTOS *(pág. PDF 61)*
* **3.1** Arreglos: demasiado rígidos para usarlos directamente
* **3.2** Slices
  * **3.2.1** `len`
  * **3.2.2** `append`
  * **3.2.3** Capacidad
  * **3.2.4** `make`
  * **3.2.5** Vaciar un slice
  * **3.2.6** Declarar un slice
  * **3.2.7** Cortar slices
  * **3.2.8** `copy`
  * **3.2.9** Convertir arreglos en slices
  * **3.2.10** Convertir slices en arreglos
* **3.3** Cadenas, runas y bytes
* **3.4** Mapas
  * **3.4.1** Leer y escribir en un mapa
  * **3.4.2** El idioma «comma ok»
  * **3.4.3** Eliminar elementos de un mapa
  * **3.4.4** Vaciar un mapa
  * **3.4.5** Comparar mapas
  * **3.4.6** Usar mapas como conjuntos
* **3.5** Structs
  * **3.5.1** Structs anónimos
  * **3.5.2** Comparar y convertir structs
* **3.6** Ejercicios
* **3.7** Cierre

### Capítulo 4: BLOQUES, SOMBREADO Y ESTRUCTURAS DE CONTROL *(pág. PDF 102)*
* **4.1** Bloques
* **4.2** Sombreado de variables (shadowing)
* **4.3** `if`
* **4.4** `for`, de cuatro maneras
  * **4.4.1** El `for` completo
  * **4.4.2** El `for` solo con condición
  * **4.4.3** El `for` infinito
  * **4.4.4** `break` y `continue`
  * **4.4.5** El `for-range`
  * **4.4.6** Etiquetar las sentencias `for`
  * **4.4.7** Elegir el `for` adecuado
* **4.5** `switch`
  * **4.5.1** `switch` en blanco
  * **4.5.2** Elegir entre `if` y `switch`
* **4.6** `goto`: sí, `goto`
* **4.7** Ejercicios
* **4.8** Cierre

---

# PARTE B — FUNCIONES, PUNTEROS Y TIPOS PROPIOS

### Capítulo 5: FUNCIONES *(pág. PDF 135)*
* **5.1** Declarar y llamar funciones
  * **5.1.1** Simular parámetros con nombre y opcionales
  * **5.1.2** Parámetros de entrada variádicos y slices
  * **5.1.3** Valores de retorno múltiples
  * **5.1.4** Los retornos múltiples son valores múltiples
  * **5.1.5** Ignorar valores devueltos
  * **5.1.6** Valores de retorno con nombre
  * **5.1.7** Retornos en blanco: ¡nunca los uses!
* **5.2** Las funciones son valores
  * **5.2.1** Declaraciones de tipos de función
  * **5.2.2** Funciones anónimas
* **5.3** Closures (clausuras)
  * **5.3.1** Pasar funciones como parámetros
  * **5.3.2** Devolver funciones desde funciones
* **5.4** `defer`
* **5.5** Go pasa todo por valor
* **5.6** Ejercicios
* **5.7** Cierre

### Capítulo 6: PUNTEROS *(pág. PDF 167)*
* **6.1** Un repaso rápido de los punteros
* **6.2** No les tengas miedo a los punteros
* **6.3** Los punteros indican parámetros mutables
* **6.4** Los punteros son el último recurso
* **6.5** Rendimiento al pasar punteros
* **6.6** El valor cero frente a la ausencia de valor
* **6.7** La diferencia entre mapas y slices
* **6.8** Slices como búferes
* **6.9** Reducir la carga de trabajo del recolector de basura
* **6.10** Ajustar el recolector de basura
* **6.11** Ejercicios
* **6.12** Cierre

### Capítulo 7: TIPOS, MÉTODOS E INTERFACES *(pág. PDF 198)*
* **7.1** Tipos en Go
* **7.2** Métodos
  * **7.2.1** Receptores de puntero y receptores de valor
  * **7.2.2** Programa tus métodos para instancias `nil`
  * **7.2.3** Los métodos también son funciones
  * **7.2.4** Funciones frente a métodos
  * **7.2.5** Declarar un tipo no es herencia
  * **7.2.6** Los tipos son documentación ejecutable
* **7.3** `iota` sirve para enumeraciones, a veces
* **7.4** Usa la incrustación (embedding) para componer
* **7.5** La incrustación no es herencia
* **7.6** Una lección rápida sobre interfaces
* **7.7** Las interfaces son duck typing con seguridad de tipos
* **7.8** Incrustación e interfaces
* **7.9** Acepta interfaces, devuelve structs
* **7.10** Interfaces y `nil`
* **7.11** Las interfaces son comparables
* **7.12** La interfaz vacía no dice nada
* **7.13** Aserciones de tipo y `type switch`
* **7.14** Usa con moderación las aserciones de tipo y los `type switch`
* **7.15** Los tipos de función son un puente hacia las interfaces
* **7.16** Las interfaces implícitas facilitan la inyección de dependencias
  * **7.16.1** Wire
* **7.17** Go no es especialmente orientado a objetos (y eso es genial)
* **7.18** Ejercicios
* **7.19** Cierre

### Capítulo 8: GENÉRICOS *(pág. PDF 247)*
* **8.1** Los genéricos reducen el código repetitivo y aumentan la seguridad de tipos
* **8.2** Introducción a los genéricos en Go
* **8.3** Las funciones genéricas abstraen algoritmos
* **8.4** Genéricos e interfaces
* **8.5** Usa términos de tipo para especificar operadores
* **8.6** Inferencia de tipos y genéricos
* **8.7** Los elementos de tipo limitan las constantes
* **8.8** Combinar funciones genéricas con estructuras de datos genéricas
* **8.9** Más sobre `comparable`
* **8.10** Lo que se dejó fuera
* **8.11** Go idiomático y genéricos
* **8.12** Añadir genéricos a la biblioteca estándar
* **8.13** Funciones futuras que se desbloquean
* **8.14** Ejercicios
* **8.15** Cierre

### Capítulo 9: ERRORES *(pág. PDF 275)*
* **9.1** Cómo manejar errores: lo básico
* **9.2** Usa cadenas para errores simples
* **9.3** Errores centinela (sentinel errors)
* **9.4** Los errores son valores
* **9.5** Envolver errores (wrapping)
* **9.6** Envolver varios errores
* **9.7** `Is` y `As`
* **9.8** Envolver errores con `defer`
* **9.9** `panic` y `recover`
* **9.10** Obtener una traza de pila a partir de un error
* **9.11** Ejercicios
* **9.12** Cierre

---

# PARTE C — ORGANIZAR Y MANTENER PROYECTOS

### Capítulo 10: MÓDULOS, PAQUETES E IMPORTACIONES *(pág. PDF 300)*
* **10.1** Repositorios, módulos y paquetes
* **10.2** Usar `go.mod`
  * **10.2.1** Usar la directiva `go` para gestionar las versiones de compilación
  * **10.2.2** La directiva `require`
* **10.3** Construir paquetes
  * **10.3.1** Importar y exportar
  * **10.3.2** Crear y acceder a un paquete
  * **10.3.3** Nombrar paquetes
  * **10.3.4** Sobrescribir el nombre de un paquete
  * **10.3.5** Documentar tu código con comentarios de Go Doc
  * **10.3.6** Usar el paquete `internal`
  * **10.3.7** Evitar dependencias circulares
  * **10.3.8** Organizar tu módulo
  * **10.3.9** Renombrar y reorganizar tu API con elegancia
  * **10.3.10** Evitar la función `init` si es posible
* **10.4** Trabajar con módulos
  * **10.4.1** Importar código de terceros
  * **10.4.2** Trabajar con versiones
  * **10.4.3** Selección de versión mínima (minimal version selection)
  * **10.4.4** Actualizar a versiones compatibles
  * **10.4.5** Actualizar a versiones incompatibles
  * **10.4.6** Vendoring
  * **10.4.7** Usar pkg.go.dev
* **10.5** Publicar tu módulo
* **10.6** Versionar tu módulo
  * **10.6.1** Sobrescribir dependencias
  * **10.6.2** Retractar una versión de tu módulo
  * **10.6.3** Usar workspaces para modificar módulos a la vez
* **10.7** Servidores proxy de módulos
  * **10.7.1** Especificar un servidor proxy
  * **10.7.2** Usar repositorios privados
* **10.8** Detalles adicionales
* **10.9** Ejercicios
* **10.10** Cierre

### Capítulo 11: HERRAMIENTAS DE GO *(pág. PDF 353)*
* **11.1** Usar `go run` para probar programas pequeños
* **11.2** Añadir herramientas de terceros con `go install`
* **11.3** Mejorar el formato de las importaciones con `goimports`
* **11.4** Usar analizadores de calidad de código
  * **11.4.1** `staticcheck`
  * **11.4.2** `revive`
  * **11.4.3** `golangci-lint`
* **11.5** Usar `govulncheck` para detectar dependencias vulnerables
* **11.6** Incrustar contenido en tu programa
  * **11.6.1** Incrustar archivos ocultos
* **11.7** Usar `go generate`
  * **11.7.1** Trabajar con `go generate` y Makefiles
* **11.8** Leer la información de compilación dentro de un binario de Go
* **11.9** Compilar binarios de Go para otras plataformas
* **11.10** Usar etiquetas de compilación (build tags)
* **11.11** Probar versiones de Go
* **11.12** Usar `go help` para saber más sobre las herramientas de Go
* **11.13** Ejercicios
* **11.14** Cierre

---

# PARTE D — CONCURRENCIA Y BIBLIOTECA ESTÁNDAR

### Capítulo 12: CONCURRENCIA EN GO *(pág. PDF 386)*
* **12.1** Cuándo usar concurrencia
* **12.2** Goroutines
* **12.3** Canales (channels)
  * **12.3.1** Leer, escribir y usar búfer
  * **12.3.2** Usar `for-range` con canales
  * **12.3.3** Cerrar un canal
  * **12.3.4** Entender cómo se comportan los canales
* **12.4** `select`
* **12.5** Prácticas y patrones de concurrencia
  * **12.5.1** Mantén tus APIs libres de concurrencia
  * **12.5.2** Goroutines, bucles `for` y variables cambiantes
  * **12.5.3** Limpia siempre tus goroutines
  * **12.5.4** Usa el contexto para terminar goroutines
  * **12.5.5** Saber cuándo usar canales con y sin búfer
  * **12.5.6** Implementar contrapresión (backpressure)
  * **12.5.7** Desactivar un `case` en un `select`
  * **12.5.8** Poner límite de tiempo al código
  * **12.5.9** Usar `WaitGroup`
  * **12.5.10** Ejecutar código exactamente una vez
  * **12.5.11** Juntar todas tus herramientas concurrentes
* **12.6** Cuándo usar mutexes en lugar de canales
* **12.7** Atómicos: probablemente no los necesites
* **12.8** Dónde aprender más sobre concurrencia
* **12.9** Ejercicios
* **12.10** Cierre

### Capítulo 13: LA BIBLIOTECA ESTÁNDAR *(pág. PDF 429)*
* **13.1** `io` y sus amigos
* **13.2** `time`
  * **13.2.1** Tiempo monótono
  * **13.2.2** Temporizadores y tiempos de espera
* **13.3** `encoding/json`
  * **13.3.1** Usar etiquetas de struct para añadir metadatos
  * **13.3.2** Unmarshaling y marshaling
  * **13.3.3** JSON, lectores y escritores
  * **13.3.4** Codificar y decodificar flujos JSON
  * **13.3.5** Análisis personalizado de JSON
* **13.4** `net/http`
  * **13.4.1** El cliente
  * **13.4.2** El servidor
  * **13.4.3** `ResponseController`
* **13.5** Registro estructurado (structured logging)
* **13.6** Ejercicios
* **13.7** Cierre

### Capítulo 14: EL CONTEXTO (CONTEXT) *(pág. PDF 468)*
* **14.1** Qué es el contexto
* **14.2** Valores
* **14.3** Cancelación
* **14.4** Contextos con plazos (deadlines)
* **14.5** Cancelación de contexto en tu propio código
* **14.6** Ejercicios
* **14.7** Cierre

---

# PARTE E — CALIDAD Y TEMAS AVANZADOS

### Capítulo 15: ESCRIBIR PRUEBAS *(pág. PDF 495)*
* **15.1** Entender lo básico de las pruebas
  * **15.1.1** Reportar fallos de prueba
  * **15.1.2** Preparar y limpiar (setup y teardown)
  * **15.1.3** Probar con variables de entorno
  * **15.1.4** Guardar datos de prueba de ejemplo
  * **15.1.5** Caché de resultados de pruebas
  * **15.1.6** Probar tu API pública
  * **15.1.7** Usar `go-cmp` para comparar resultados de pruebas
* **15.2** Ejecutar pruebas por tabla (table tests)
* **15.3** Ejecutar pruebas de forma concurrente
* **15.4** Comprobar la cobertura de código
* **15.5** Fuzzing
* **15.6** Usar benchmarks
* **15.7** Usar stubs en Go
* **15.8** Usar `httptest`
* **15.9** Usar pruebas de integración y etiquetas de compilación
* **15.10** Encontrar problemas de concurrencia con el detector de condiciones de carrera (data race detector)
* **15.11** Ejercicios
* **15.12** Cierre

### Capítulo 16: AQUÍ HAY DRAGONES: REFLECT, UNSAFE Y CGO *(pág. PDF 546)*
* **16.1** La reflexión permite trabajar con tipos en tiempo de ejecución
  * **16.1.1** Tipos, clases (kinds) y valores
  * **16.1.2** Crear valores nuevos
  * **16.1.3** Usar reflexión para comprobar si el valor de una interfaz es `nil`
  * **16.1.4** Usar reflexión para escribir un marshaler de datos
  * **16.1.5** Construir funciones con reflexión para automatizar tareas repetitivas
  * **16.1.6** Puedes construir structs con reflexión, pero no lo hagas
  * **16.1.7** La reflexión no puede crear métodos
  * **16.1.8** Usa la reflexión solo si vale la pena
* **16.2** `unsafe` no es seguro
  * **16.2.1** Usar `Sizeof` y `Offsetof`
  * **16.2.2** Usar `unsafe` para convertir datos binarios externos
  * **16.2.3** Acceder a campos no exportados
  * **16.2.4** Usar herramientas de `unsafe`
* **16.3** `cgo` es para integrar, no para ganar rendimiento
* **16.4** Ejercicios
* **16.5** Cierre

### Material final
* **17.1** Índice alfabético *(pág. PDF 587; no se detalla)*
* **17.2** Sobre el autor *(pág. PDF 717; no se detalla)*

---

## 3. Propuesta de ritmo (mía, no viene del libro)

| Parte | Capítulos | Duración sugerida | Práctica sugerida |
|---|---|---|---|
| **A. Primeros pasos y tipos** | 1–4 | 5 semanas | Resolver los ejercicios de cada capítulo y escribir una utilidad de línea de comandos con slices, mapas y structs. |
| **B. Funciones, punteros y tipos** | 5–9 | 8 semanas | Modelar un dominio simple con interfaces, genéricos y errores envueltos (`errors.Is` y `errors.As`). |
| **C. Proyectos** | 10–11 | 4 semanas | Crear un módulo publicable, con paquetes, documentación `go doc` y análisis con `golangci-lint`. |
| **D. Concurrencia y biblioteca** | 12–14 | 6 semanas | Escribir un servicio HTTP pequeño con `context`, tiempos de espera y registro estructurado. |
| **E. Calidad y avanzado** | 15–16 | 4 semanas | Cubrir con pruebas por tabla, benchmarks y detector de condiciones de carrera el proyecto anterior. |

Total aproximado: **~27 semanas** a ritmo de 5–8 h/semana. Los capítulos tienen sección de ejercicios (excepto el material final). Para un curso introductorio, las Partes A y B, el capítulo 12 (concurrencia) y el 15 (pruebas) son el núcleo; el capítulo 16 puede quedar como opcional.

---

## 4. Notas de fidelidad (qué es verificado y qué es inferido)

1. **Fuente de la estructura:** este PDF trae **marcadores integrados** con los 16 capítulos y todos sus subapartados; los niveles de jerarquía vienen del archivo, no de mi inferencia. Incluí todas las secciones. No incluí los elogios de los lectores, los agradecimientos ni el contenido del índice alfabético (que ocupa unas 130 páginas), ni el texto de «Sobre el autor».
2. **Páginas PDF, no impresas:** las páginas indicadas son las del archivo PDF (718 en total) y no coinciden con la numeración impresa del libro.
3. **Páginas con poco texto:** solo 3 páginas tenían muy poco texto. Las revisé en una hoja de contacto: la 1 es la portada, la 5 la portadilla y la 178 es una página completa de diagramas de memoria del capítulo de punteros. Por ser de baja resolución, no puedo descartar un detalle pequeño.
4. **Alcance de la lectura:** solo leí los marcadores, el inicio del prefacio y los créditos. **No leí el contenido interno de los capítulos**, por lo que este temario describe qué cubre el libro, no el detalle de cada sección.
5. **Vigencia:** es la 2.ª edición (enero de 2024) y el prefacio menciona los cambios de Go 1.22 (nuevas reglas de ámbito de las variables del bucle `for`). Go publica versiones cada seis meses, así que verifica qué ha cambiado desde entonces antes de basar un curso en él.
6. **Derechos de autor:** la página de créditos dice «Copyright © 2024 Jon Bodner. All rights reserved.» (O'Reilly). Los títulos están redactados con mis palabras, pero si vas a **publicar** este temario o usarlo en un curso comercial, conviene que verifiques que no infrinja los términos de uso. Esto no es asesoría legal.
7. **Las partes, las duraciones, las prácticas y la relación con tu ruta de cursos** son decisiones o inferencias mías; no vienen del libro.
