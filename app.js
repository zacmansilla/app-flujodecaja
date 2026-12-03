const meses = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

const contenedorMeses = document.getElementById("contenedor-meses");
const formulario = document.getElementById("formulario-flujo");
const cajaResultado = document.getElementById("caja-resultado");
const contenedorGrafico = document.getElementById("contenedor-grafico");

let instanciaGrafico = null;
let reporteActual = null;

// 1. Generar los 12 meses
meses.forEach((mes, indice) => {
  const fila = document.createElement("div");
  fila.className = "fila-mes";
  fila.innerHTML = `
    <label for="ingreso-${indice}">${mes}</label>
    <input type="number" id="ingreso-${indice}" class="input-ingreso" min="0" step="0.01" placeholder="0.00" required>
    <input type="number" id="egreso-${indice}" class="input-egreso" min="0" step="0.01" placeholder="0.00" required>
  `;
  contenedorMeses.appendChild(fila);
});

// 2. Procesar formulario
formulario.addEventListener("submit", function(evento) {
  evento.preventDefault();

  const inputsIngresos = document.querySelectorAll(".input-ingreso");
  const inputsEgresos = document.querySelectorAll(".input-egreso");

  const datosIngresos = [];
  const datosEgresos = [];
  const balanceAcumulado = [];
  const detalleMensual = [];

  let totalIngresos = 0;
  let totalEgresos = 0;
  let acumulado = 0;

  for (let i = 0; i < meses.length; i++) {
    const ing = parseFloat(inputsIngresos[i].value) || 0;
    const egr = parseFloat(inputsEgresos[i].value) || 0;
    const netoMes = ing - egr;
    acumulado += netoMes;

    datosIngresos.push(ing);
    datosEgresos.push(egr);
    balanceAcumulado.push(acumulado);

    totalIngresos += ing;
    totalEgresos += egr;

    detalleMensual.push({
      mes: meses[i],
      ingresos: ing,
      egresos: egr,
      netoMes: netoMes,
      acumulado: acumulado
    });
  }

  const balanceNeto = totalIngresos - totalEgresos;
  let diagnostico = "";

  if (totalIngresos > totalEgresos) {
    diagnostico = "El flujo de caja NO genera perdidas (Ganancia neta)";
  } else if (totalEgresos > totalIngresos) {
    diagnostico = "El flujo de caja SI genera perdidas (Deficit neto)";
  } else {
    diagnostico = "Punto de equilibrio (Sin ganancias ni perdidas)";
  }

  reporteActual = {
    detalleMensual,
    totalIngresos,
    totalEgresos,
    balanceNeto,
    diagnostico
  };

  mostrarResultado(totalIngresos, totalEgresos, balanceNeto);
  renderizarGrafico(datosIngresos, datosEgresos, balanceAcumulado);
});

// 3. Mostrar diagnóstico en pantalla
function mostrarResultado(ingresos, egresos, balance) {
  const titulo = document.getElementById("titulo-resultado");
  const mensaje = document.getElementById("mensaje-resultado");

  cajaResultado.className = "resultado";

  if (ingresos > egresos) {
    cajaResultado.classList.add("ganancia");
    titulo.textContent = "✅ El flujo de caja NO genera pérdidas";
    mensaje.textContent = "Los ingresos superan a los egresos. La empresa gana dinero en el año.";
  } else if (egresos > ingresos) {
    cajaResultado.classList.add("perdida");
    titulo.textContent = "❌ El flujo de caja SÍ genera pérdidas";
    mensaje.textContent = "Los egresos superan a los ingresos. La empresa pierde dinero en el año.";
  } else {
    cajaResultado.classList.add("equilibrio");
    titulo.textContent = "⚖️ Punto de equilibrio";
    mensaje.textContent = "Los ingresos y egresos son exactamente iguales. No hay ganancias ni pérdidas.";
  }

  document.getElementById("total-ingresos").textContent = `Ingresos: $${ingresos.toLocaleString("es-AR", { minimumFractionDigits: 2 })}`;
  document.getElementById("total-egresos").textContent = `Egresos: $${egresos.toLocaleString("es-AR", { minimumFractionDigits: 2 })}`;
  document.getElementById("balance-neto").textContent = `Balance Final: $${balance.toLocaleString("es-AR", { minimumFractionDigits: 2 })}`;

  cajaResultado.style.display = "block";
}

// 4. Gráfico mixto: Barras (Ingresos/Egresos) + Línea (Balance Acumulado)
function renderizarGrafico(datosIngresos, datosEgresos, balanceAcumulado) {
  contenedorGrafico.style.display = "block";
  const ctx = document.getElementById("grafico-flujo").getContext("2d");

  if (instanciaGrafico) {
    instanciaGrafico.destroy();
  }

  instanciaGrafico = new Chart(ctx, {
    data: {
      labels: meses,
      datasets: [
        {
          type: "line",
          label: "Balance Acumulado ($)",
          data: balanceAcumulado,
          borderColor: "#2980b9",
          backgroundColor: "rgba(41, 128, 185, 0.15)",
          borderWidth: 3,
          pointBackgroundColor: "#2980b9",
          pointRadius: 5,
          tension: 0.3,
          fill: false,
          order: 1
        },
        {
          type: "bar",
          label: "Ingresos ($)",
          data: datosIngresos,
          backgroundColor: "rgba(46, 204, 113, 0.75)",
          borderColor: "rgba(39, 174, 96, 1)",
          borderWidth: 1,
          borderRadius: 4,
          order: 2
        },
        {
          type: "bar",
          label: "Egresos ($)",
          data: datosEgresos,
          backgroundColor: "rgba(231, 76, 60, 0.75)",
          borderColor: "rgba(192, 57, 43, 1)",
          borderWidth: 1,
          borderRadius: 4,
          order: 3
        }
      ]
    },
    options: {
      responsive: true,
      interaction: {
        mode: "index",
        intersect: false
      },
      plugins: {
        title: {
          display: true,
          text: "Flujo de Caja Mensual y Tendencia de Balance Acumulado",
          font: { size: 16 }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              let label = context.dataset.label || "";
              if (label) label += ": ";
              label += "$" + context.parsed.y.toLocaleString("es-AR", { minimumFractionDigits: 2 });
              return label;
            }
          }
        }
      },
      scales: {
        y: {
          ticks: {
            callback: function(value) {
              return "$" + value.toLocaleString("es-AR");
            }
          }
        }
      }
    }
  });
}

// 5. Exportar a CSV (Compatible con Excel)
document.getElementById("btn-csv").addEventListener("click", function() {
  if (!reporteActual) return;

  let csv = "\uFEFF";
  csv += "Mes;Ingresos ($);Egresos ($);Balance Mensual ($);Balance Acumulado ($)\n";

  reporteActual.detalleMensual.forEach(fila => {
    csv += `${fila.mes};${fila.ingresos.toFixed(2)};${fila.egresos.toFixed(2)};${fila.netoMes.toFixed(2)};${fila.acumulado.toFixed(2)}\n`;
  });

  csv += `\nTOTAL ANUAL;${reporteActual.totalIngresos.toFixed(2)};${reporteActual.totalEgresos.toFixed(2)};${reporteActual.balanceNeto.toFixed(2)};-\n`;
  csv += `DIAGNOSTICO;${reporteActual.diagnostico}\n`;

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = "Reporte_Flujo_de_Caja_Anual.csv";
  enlace.click();
  URL.revokeObjectURL(url);
});

// 6. Exportar a PDF
document.getElementById("btn-pdf").addEventListener("click", function() {
  if (!reporteActual) return;

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.setTextColor(44, 62, 80);
  doc.text("Reporte de Flujo de Caja Anual", 14, 20);

  doc.setFontSize(11);
  doc.setTextColor(60, 60, 60);
  doc.text(`Diagnostico: ${reporteActual.diagnostico}`, 14, 30);
  doc.text(`Total Ingresos: $${reporteActual.totalIngresos.toLocaleString("es-AR", { minimumFractionDigits: 2 })}`, 14, 38);
  doc.text(`Total Egresos:  $${reporteActual.totalEgresos.toLocaleString("es-AR", { minimumFractionDigits: 2 })}`, 14, 44);
  doc.text(`Balance Final:  $${reporteActual.balanceNeto.toLocaleString("es-AR", { minimumFractionDigits: 2 })}`, 14, 50);

  let y = 62;
  doc.setFont(undefined, "bold");
  doc.text("Mes", 14, y);
  doc.text("Ingresos", 55, y);
  doc.text("Egresos", 95, y);
  doc.text("Neto Mes", 135, y);
  doc.text("Acumulado", 172, y);
  doc.line(14, y + 2, 196, y + 2);

  doc.setFont(undefined, "normal");
  y += 8;

  reporteActual.detalleMensual.forEach(fila => {
    doc.text(fila.mes, 14, y);
    doc.text(`$${fila.ingresos.toFixed(2)}`, 55, y);
    doc.text(`$${fila.egresos.toFixed(2)}`, 95, y);
    doc.text(`$${fila.netoMes.toFixed(2)}`, 135, y);
    doc.text(`$${fila.acumulado.toFixed(2)}`, 172, y);
    y += 7;
  });

  const canvasGrafico = document.getElementById("grafico-flujo");
  const imagenGrafico = canvasGrafico.toDataURL("image/png", 1.0);
  doc.addImage(imagenGrafico, "PNG", 14, y + 8, 182, 85);

  doc.save("Reporte_Flujo_de_Caja_Anual.pdf");
});

// 7. Cargar datos de ejemplo
document.getElementById("btn-prueba").addEventListener("click", function() {
  const ejemplosIngresos = new Array(15000, 14000, 16500, 13000, 18000, 17000, 19000, 16000, 17500, 20000, 22000, 25000);
  const ejemplosEgresos  = new Array(12000, 13500, 14000, 15000, 14500, 16000, 15500, 16500, 14000, 16000, 18000, 19000);


  document.querySelectorAll(".input-ingreso").forEach((input, i) => input.value = ejemplosIngresos[i]);
  document.querySelectorAll(".input-egreso").forEach((input, i) => input.value = ejemplosEgresos[i]);
});

// 8. Limpiar todo
document.getElementById("btn-limpiar").addEventListener("click", function() {
  formulario.reset();
  cajaResultado.style.display = "none";
  contenedorGrafico.style.display = "none";
  reporteActual = null;
  if (instanciaGrafico) {
    instanciaGrafico.destroy();
    instanciaGrafico = null;
  }
});
