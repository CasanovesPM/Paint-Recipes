const formulas = {
  latex: {
    base: [
      ["Agua", 400],
      ["Emulsión Acrílica (Acronal)", 250],
      ["Carbonato de Calcio", 250],
      ["Caolín", 100],
      ["Dióxido de Titanio", 50],
      ["Espesante HEC", 2],
      ["Amoníaco", 1],
      ["Antiespumante", 2],
      ["Fungicida", 1],
      ["Coalescente", 10],
      ["Conservante", 1]
    ],
    proceso: [
      { paso: "Disolver el espesante en parte del agua y agitar hasta gelificar.", tiempo: "10 min", rpm: 800 },
      { paso: "Agregar el carbonato, caolín y dióxido de titanio lentamente.", tiempo: "15 min", rpm: 900 },
      { paso: "Añadir la emulsión acrílica y mezclar a fondo.", tiempo: "10 min", rpm: 700 },
      { paso: "Incorporar el resto de aditivos.", tiempo: "5 min", rpm: 600 },
      { paso: "Ajustar pH con amoníaco.", tiempo: "3 min", rpm: 400 },
      { paso: "Homogeneizar y envasar.", tiempo: "5 min", rpm: 500 }
    ],
    aplicacion: {
      tiempoSecado: "1-2 horas entre manos",
      velocidad: "8-10 m²/L"
    }
  },

  epoxi: {
    base: [
      ["Resina Epoxi Parte A", 500],
      ["Endurecedor Parte B", 250],
      ["Pigmento", 30],
      ["Solvente Epoxi", 100]
    ],
    proceso: [
      { paso: "Mezclar la resina Parte A con el pigmento.", tiempo: "8 min", rpm: 700 },
      { paso: "Agregar solvente epoxi y agitar bien.", tiempo: "5 min", rpm: 600 },
      { paso: "Incorporar Parte B justo antes de aplicar (mezcla 2:1).", tiempo: "2 min", rpm: 500 },
      { paso: "Aplicar con rodillo sobre superficie limpia.", tiempo: "Aplicación directa", rpm: 0 }
    ],
    aplicacion: {
      tiempoSecado: "6-8 horas al tacto",
      velocidad: "5-6 m²/L"
    }
  },

  poliuretanica: {
    base: [
      ["Resina Poliuretánica", 500],
      ["Catalizador", 150],
      ["Solvente PU", 150],
      ["Pigmento", 40]
    ],
    proceso: [
      { paso: "Mezclar la resina con el pigmento y solvente.", tiempo: "10 min", rpm: 600 },
      { paso: "Agregar catalizador justo antes de aplicar.", tiempo: "2 min", rpm: 400 },
      { paso: "Aplicar en capas finas, dejando secar entre manos.", tiempo: "Aplicación", rpm: 0 },
      { paso: "Limpiar los equipos inmediatamente.", tiempo: "Inmediato", rpm: 0 }
    ],
    aplicacion: {
      tiempoSecado: "4-6 horas entre manos",
      velocidad: "6-7 m²/L"
    }
  },

  membrana: {
    base: [
      ["Acronal u otro ligante", 300],
      ["Agua", 400],
      ["Carbonato de Calcio", 250],
      ["Espesante HEC", 3],
      ["Fibras Acrílicas", 20],
      ["Fungicida", 2]
    ],
    proceso: [
      { paso: "Disolver el espesante en el agua hasta formar gel.", tiempo: "10 min", rpm: 800 },
      { paso: "Agregar cargas y fibras agitando.", tiempo: "15 min", rpm: 900 },
      { paso: "Incorporar el ligante (Acronal) lentamente.", tiempo: "10 min", rpm: 700 },
      { paso: "Agregar fungicida y mezclar bien.", tiempo: "5 min", rpm: 500 },
      { paso: "Aplicar en techos limpios en 2 o 3 manos.", tiempo: "Aplicación", rpm: 0 }
    ],
    aplicacion: {
      tiempoSecado: "4-6 horas por mano",
      velocidad: "1-2 m²/L"
    }
  },

  fibrada: {
    base: [
      ["Emulsión Acrílica", 300],
      ["Fibras de vidrio o acrílicas", 30],
      ["Agua", 350],
      ["Carbonato de Calcio", 300],
      ["Espesante HEC", 2],
      ["Fungicida", 1]
    ],
    proceso: [
      { paso: "Formar gel con espesante y agua.", tiempo: "10 min", rpm: 800 },
      { paso: "Agregar cargas y fibras bajo agitación constante.", tiempo: "15 min", rpm: 900 },
      { paso: "Incorporar la emulsión y aditivos.", tiempo: "10 min", rpm: 700 },
      { paso: "Aplicar con pincel grueso o llana sobre superficies horizontales.", tiempo: "Aplicación", rpm: 0 }
    ],
    aplicacion: {
      tiempoSecado: "6-8 horas",
      velocidad: "1-1.5 m²/L"
    }
  },

  sellador: {
    base: [
      ["Acronal o PVA", 250],
      ["Agua", 750],
      ["Amoníaco", 1],
      ["Antiespumante", 1]
    ],
    proceso: [
      { paso: "Mezclar agua con antiespumante.", tiempo: "3 min", rpm: 500 },
      { paso: "Agregar lentamente el ligante bajo agitación.", tiempo: "10 min", rpm: 600 },
      { paso: "Ajustar el pH con amoníaco si es necesario.", tiempo: "2 min", rpm: 400 },
      { paso: "Dejar reposar 1 hora antes de aplicar.", tiempo: "60 min", rpm: 0 }
    ],
    aplicacion: {
      tiempoSecado: "30-60 minutos",
      velocidad: "10-14 m²/L"
    }
  },

  esmalte: {
    base: [
      ["Resina Alquídica", 400],
      ["Pigmento", 30],
      ["Solvente Sintético", 200],
      ["Secante", 5]
    ],
    proceso: [
      { paso: "Dispersar pigmento en parte del solvente.", tiempo: "8 min", rpm: 600 },
      { paso: "Agregar resina alquídica lentamente.", tiempo: "10 min", rpm: 500 },
      { paso: "Incorporar el resto del solvente y secante.", tiempo: "5 min", rpm: 400 },
      { paso: "Homogeneizar durante 10 minutos.", tiempo: "10 min", rpm: 700 }
    ],
    aplicacion: {
      tiempoSecado: "8-12 horas",
      velocidad: "10-12 m²/L"
    }
  },

  enduido: {
    base: [
      ["Carbonato de Calcio", 600],
      ["Caolín", 300],
      ["Adhesivo PVA", 200],
      ["Agua", 400],
      ["Fungicida", 2]
    ],
    proceso: [
      { paso: "Mezclar agua con fungicida.", tiempo: "5 min", rpm: 400 },
      { paso: "Agregar lentamente el adhesivo (PVA).", tiempo: "8 min", rpm: 500 },
      { paso: "Incorporar las cargas bajo agitación continua.", tiempo: "12 min", rpm: 800 },
      { paso: "Mezclar hasta obtener una pasta homogénea sin grumos.", tiempo: "10 min", rpm: 600 }
    ],
    aplicacion: {
      tiempoSecado: "2-3 horas",
      velocidad: "1 m²/kg (dependiendo del espesor)"
    }
  }
};



const productoSelect = document.getElementById("productoSelect");
const volumenSelect = document.getElementById("volumenSelect");
const listaFormula = document.getElementById("listaFormula");
const listaProceso = document.getElementById("listaProceso");
const listaAplicacion = document.getElementById("listaAplicacion");
const listaGuardadas = document.getElementById("listaGuardadas");

function mostrarFormula() {
  const tipo = productoSelect.value;
  const volumen = parseFloat(volumenSelect.value) || 1;

  listaFormula.innerHTML = "";
  listaProceso.innerHTML = "";
  listaAplicacion.innerHTML = "";

  const data = formulas[tipo];
  if (!data) {
    console.warn("Producto no encontrado:", tipo);
    return;
  }

  // Mostrar ingredientes (base)
  data.base.forEach(([nombre, cantidad]) => {
    const li = document.createElement("li");
    li.textContent = `${nombre}: ${(cantidad * volumen).toFixed(2)}`;
    listaFormula.appendChild(li);
  });

  // Mostrar proceso con tiempo y rpm
  data.proceso.forEach((pasoObj, i) => {
    const li = document.createElement("li");
    li.textContent = `${i + 1}. ${pasoObj.paso} (⏱️ ${pasoObj.tiempo} - ⚙️ ${pasoObj.rpm} rpm)`;
    listaProceso.appendChild(li);
  });

  // Mostrar información de aplicación
  const li1 = document.createElement("li");
  li1.textContent = `⏳ Tiempo de Secado: ${data.aplicacion.tiempoSecado}`;
  listaAplicacion.appendChild(li1);

  const li2 = document.createElement("li");
  li2.textContent = `📐 Rendimiento: ${data.aplicacion.velocidad}`;
  listaAplicacion.appendChild(li2);
}

function guardarFormula() {
  const tipo = productoSelect.value;
  const volumen = volumenSelect.value;
  if (!tipo) return alert("Seleccioná un producto");

  const clave = `${tipo}_${volumen}`;
  localStorage.setItem(clave, JSON.stringify({
    formula: listaFormula.innerHTML,
    proceso: listaProceso.innerHTML,
    aplicacion: listaAplicacion.innerHTML
  }));
  cargarGuardadas();
  alert("✅ Fórmula guardada");
}

function cargarGuardadas() {
  listaGuardadas.innerHTML = "";
  for (let i = 0; i < localStorage.length; i++) {
    const clave = localStorage.key(i);
    const li = document.createElement("li");
    li.textContent = clave;
    li.style.cursor = "pointer";
    li.onclick = () => {
      const data = JSON.parse(localStorage.getItem(clave));
      listaFormula.innerHTML = data.formula;
      listaProceso.innerHTML = data.proceso;
      listaAplicacion.innerHTML = data.aplicacion || "";
    };
    listaGuardadas.appendChild(li);
  }
}

function exportarPDF() {
  const producto = productoSelect.options[productoSelect.selectedIndex].text;
  const volumen = volumenSelect.value;

  const doc = new window.jsPDF();
  doc.setFontSize(16);
  doc.text(`Fórmula: ${producto} (${volumen}L)`, 10, 20);

  let y = 30;
  doc.setFontSize(12);
  doc.text("Ingredientes:", 10, y);
  y += 10;
  listaFormula.querySelectorAll("li").forEach(li => {
    doc.text("- " + li.textContent, 10, y);
    y += 7;
  });

  y += 5;
  doc.text("Proceso:", 10, y);
  y += 10;
  listaProceso.querySelectorAll("li").forEach(li => {
    doc.text(li.textContent, 10, y);
    y += 7;
  });

  y += 5;
  doc.text("Aplicación:", 10, y);
  y += 10;
  listaAplicacion.querySelectorAll("li").forEach(li => {
    doc.text("- " + li.textContent, 10, y);
    y += 7;
  });

  doc.save(`${producto}_${volumen}L.pdf`);
}

productoSelect.addEventListener("change", mostrarFormula);
volumenSelect.addEventListener("change", mostrarFormula);
window.onload = cargarGuardadas;
