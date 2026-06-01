const juegos = [
  { titulo: "The Last of Us",   categoria: "accion" },
  { titulo: "F1",               categoria: "deportes" },
  { titulo: "God of War",       categoria: "accion" },
  { titulo: "FC26",             categoria: "deportes" },
  { titulo: "Uncharted 4",      categoria: "accion" },
  { titulo: "Counter Strike 2", categoria: "accion" },
  { titulo: "Spider-Man",       categoria: "accion" },
  { titulo: "Minecraft",        categoria: "sandbox" }
];

const grilla = document.getElementById("grilla-listado");
const btnTodos = document.getElementById("btn-todos");
const btnAccion = document.getElementById("btn-accion");

function renderizar(lista) {
  grilla.innerHTML = "";
  lista.forEach(function(j) {
    const div = document.createElement("div");
    div.className = "item-listado";
    div.innerHTML = `
      <div class="titulo">${j.titulo}</div>
      <div class="categoria">${j.categoria}</div>
    `;
    grilla.appendChild(div);
  });
}

renderizar(juegos);
btnTodos.classList.add("activo");

//evento: mostrar todos
btnTodos.addEventListener("click", function() {
  renderizar(juegos);
  btnTodos.classList.add("activo");
  btnAccion.classList.remove("activo");
});

//evento: filtrar con filter()
btnAccion.addEventListener("click", function() {
  const soloAccion = juegos.filter(function(j) {
    return j.categoria === "accion";
  });
  renderizar(soloAccion);
  btnAccion.classList.add("activo");
  btnTodos.classList.remove("activo");
});