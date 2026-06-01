const meriendas = [
  { nombre: "Manzana con mantequilla de maní", emoji: "🍎", desc: "Energía duradera y proteínas" },
  { nombre: "Yogur con granola",               emoji: "🥣", desc: "Probióticos y fibra natural" },
  { nombre: "Tostadas con queso",              emoji: "🧀", desc: "Calcio y carbohidratos complejos" },
  { nombre: "Nueces y almendras",              emoji: "🥜", desc: "Grasas saludables y minerales" },
  { nombre: "Banana con avena",                emoji: "🍌", desc: "Potasio y energía sostenida" },
  { nombre: "Zanahoria con hummus",            emoji: "🥕", desc: "Vitamina A y proteína vegetal" }
];

//Renderizar lista con map()
const lista = document.getElementById("lista-meriendas");

meriendas.map(function(m) {
  const li = document.createElement("li");
  li.className = "item-merienda";
  li.innerHTML = `
    <div class="emoji">${m.emoji}</div>
    <div>
      <div class="nombre">${m.nombre}</div>
      <div class="descripcion">${m.desc}</div>
    </div>
  `;
  lista.appendChild(li);
});

//Función que muestra la cantidad en el DOM
function mostrarCantidad() {
  const total = meriendas.length;
  const resultado = document.getElementById("resultado");
  const cantidad = document.getElementById("cantidad");

  if (total > 0) {
    cantidad.textContent = total;
    resultado.style.display = "block";
  }
}

/*Manejo de eventos*/
document.getElementById("btn-cantidad").addEventListener("click", mostrarCantidad);