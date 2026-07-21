console.log("JavaScript funcionando correctamente");

const formulario = document.getElementById("formularioContacto");

if(formulario){

formulario.addEventListener("submit", function(event){

event.preventDefault();

alert("Gracias por contactarnos. Su mensaje fue enviado correctamente.");

formulario.reset();
});
}

const elementos = document.querySelectorAll(".card");

window.addEventListener("scroll",()=>{

elementos.forEach(elemento=>{

let posicion = elemento.getBoundingClientRect().top;

let alturaPantalla = window.innerHeight;

if(posicion < alturaPantalla - 100){

elemento.style.opacity="1";

elemento.style.transform="translateY(0)";
}
});
});

let fecha = new Date();

console.log(
"Página cargada el: " + fecha.toLocaleDateString()
);
