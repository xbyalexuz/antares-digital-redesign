
const cursos = [
{
nombre:"JavaScript Avanzado",
categoria:"programacion",
duracion:"60h",
precio:"220€"
},

{
nombre:"Marketing Digital Profesional",
categoria:"marketing",
duracion:"45h",
precio:"180€"
},

{
nombre:"HTML y CSS Responsive",
categoria:"programacion",
duracion:"35h",
precio:"150€"
}
];

const contenedor = document.getElementById("contenedorCursos");
const buscador = document.getElementById("buscador");
const filtro = document.getElementById("filtroCategoria");

function mostrarCursos(lista){

contenedor.innerHTML = "";

lista.forEach(curso => {

const card = document.createElement("div");

card.classList.add("card");

card.innerHTML = `
<div class="icon">📘</div>
<h3>${curso.nombre}</h3>
<p><strong>Categoría:</strong> ${curso.categoria}</p>
<p><strong>Duración:</strong> ${curso.duracion}</p>
<p><strong>Precio:</strong> ${curso.precio}</p>
<button class="primary-btn">Ver detalles</button>
`;

contenedor.appendChild(card);

});
}

mostrarCursos(cursos);

function filtrarCursos(){

const texto = buscador.value.toLowerCase();
const categoria = filtro.value;

const filtrados = cursos.filter(curso => {

const coincideTexto = curso.nombre.toLowerCase().includes(texto);

const coincideCategoria =
categoria === "todos" ||
curso.categoria === categoria;

return coincideTexto && coincideCategoria;

});

mostrarCursos(filtrados);

}

buscador.addEventListener("input", filtrarCursos);
filtro.addEventListener("change", filtrarCursos);
