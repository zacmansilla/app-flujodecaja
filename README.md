# Análisis de Flujo de Caja Anual

Aplicación web interactiva diseñada para registrar ingresos y egresos mensuales, evaluar la rentabilidad anual, visualizar la tendencia financiera mediante gráficos y exportar los resultados en distintos formatos.

---

## Arquitectura y Flujo de Procesos

A continuación se detallan los procesos estructurales y funcionales que componen la aplicación según su código HTML:

### 1. Carga de Recursos y Dependencias (`<head>`)
* **Configuración Base:** Define la codificación de caracteres (`UTF-8`) y la escala responsiva (`viewport`) para adaptarse a distintos dispositivos.
* **Hojas de Estilo (`style.css`):** Vincula el archivo CSS local encargado de la presentación visual, distribución de columnas y diseño de botones.
* **Librerías Externas (CDN):** 
  * **Chart.js (v4.6.2):** Biblioteca cargada para renderizar gráficos interactivos en el navegador.
  * **jsPDF (Nota técnica):** El código incluye un comentario indicando su uso para exportar PDF, aunque la etiqueta `<script>` actual apunta erróneamente a `https://cloudflare.com` en lugar de la URL directa del paquete `jspdf.umd.min.js`.

### 2. Captura de Datos y Controles de Formulario (`#formulario-flujo`)
* **Encabezado de Tabla (`.tabla-encabezado`):** Estructura visualmente las tres columnas principales de entrada: *Mes*, *Ingresos ($)* y *Egresos ($)*.
* **Generación Dinámica de Filas (`#contenedor-meses`):** Contenedor vacío destinado a ser poblado dinámicamente desde JavaScript con los campos de entrada correspondientes a los 12 meses del año.
* **Panel de Acciones (`.acciones`):**
  * **Analizar Flujo (`type="submit"`):** Dispara el evento de envío del formulario para procesar los cálculos financieros.
  * **Cargar Ejemplo (`#btn-prueba`):** Rellena automáticamente los campos con datos ficticios para probar el funcionamiento de la herramienta sin carga manual.
  * **Limpiar (`#btn-limpiar`):** Restablece todos los campos numéricos, oculta resultados previos y reinicia el estado de la interfaz.

### 3. Diagnóstico y Resumen Financiero (`#caja-resultado`)
* **Evaluación de Rentabilidad (`#titulo-resultado` y `#mensaje-resultado`):** Muestran el estado general del flujo de caja (ej. superávit, déficit o equilibrio) junto con una interpretación textual del resultado.
* **Desglose de Totales (`.detalle-totales`):** Presenta los tres indicadores clave calculados:
  * `#total-ingresos`: Sumatoria anual de todas las entradas de dinero.
  * `#total-egresos`: Sumatoria anual de todas las salidas o gastos.
  * `#balance-neto`: Diferencia neta resultante entre ingresos y egresos.

### 4. Visualización Gráfica y Exportación (`#contenedor-grafico`)
* **Renderizado de Gráfico (`<canvas id="grafico-flujo">`):** Lienzo HTML5 utilizado por **Chart.js** para dibujar un gráfico mixto (generalmente barras para flujos mensuales y línea para la tendencia acumulada).
* **Exportación de Reportes (`.acciones-exportar`):**
  * **Exportar a CSV (`#btn-csv`):** Convierte los datos procesados en un archivo de valores separados por comas compatible con Microsoft Excel u hojas de cálculo.
  * **Exportar a PDF (`#btn-pdf`):** Genera un documento portátil con el resumen financiero y/o la captura del gráfico.

### 5. Lógica de Negocio (`app.js`)
* **Controlador Principal:** Archivo JavaScript local cargado al final del `<body>` para garantizar que todo el árbol DOM esté disponible antes de asignar eventos, manipular elementos y ejecutar cálculos.
