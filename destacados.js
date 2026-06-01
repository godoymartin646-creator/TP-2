const peliculas = [
  { titulo: "El prestigio",      detalle: "Thriller · 2006" },
  { titulo: "Interstellar",      detalle: "Ciencia ficción · 2014" },
  { titulo: "El código enigma",  detalle: "Drama histórico · 2014" },
  { titulo: "El padrino",        detalle: "Drama · 1972" },
  { titulo: "Volver al futuro",  detalle: "Aventura · 1985" },
  { titulo: "Metegol",           detalle: "Animación · 2013" }
];

const grilla = document.getElementById("grilla-tarjetas");
const numSeleccion = document.getElementById("num-seleccion");

//Renderizar tarjetas con forEach
peliculas.forEach(function(p) {
  const div = document.createElement("div");
  div.className = "tarjeta";
  div.innerHTML = `
    <div class="titulo">${p.titulo}</div>
    <div class="detalle">${p.detalle}</div>
  `;

  //Evento de clic: toggle de clase y actualización del contador
  div.addEventListener("click", function() {
    div.classList.toggle("seleccionada");
    actualizarContador();
  });

  grilla.appendChild(div);
});

function actualizarContador() {
  const seleccionadas = document.querySelectorAll(".tarjeta.seleccionada").length;
  numSeleccion.textContent = seleccionadas;
}