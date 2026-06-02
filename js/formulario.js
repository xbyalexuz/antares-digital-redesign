
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(e){

e.preventDefault();

const nombre = document.getElementById("nombre").value.trim();
const email = document.getElementById("email").value.trim();
const telefono = document.getElementById("telefono").value.trim();
const mensaje = document.getElementById("mensaje").value.trim();
const rgpd = document.getElementById("rgpd").checked;

const errores = [];

const regexEmail = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
const regexTelefono = /^[0-9]{9}$/;

if(nombre === ""){
errores.push("El nombre es obligatorio");
}

if(!regexEmail.test(email)){
errores.push("Email inválido");
}

if(!regexTelefono.test(telefono)){
errores.push("Teléfono inválido");
}

if(mensaje.length < 10){
errores.push("El mensaje debe tener mínimo 10 caracteres");
}

if(!rgpd){
errores.push("Debes aceptar la política de privacidad");
}

const contenedorErrores = document.getElementById("errores");

if(errores.length > 0){
contenedorErrores.innerHTML = errores.join("<br>");
}else{
contenedorErrores.style.color = "green";
contenedorErrores.innerHTML = "Formulario enviado correctamente";
formulario.reset();
}

});
