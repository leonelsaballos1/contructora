function cambiarIdioma(idioma){

let elementos = document.querySelectorAll("[data-es]");

elementos.forEach(el=>{

el.textContent = el.getAttribute("data-"+idioma);

});

}

function menu(){

let nav=document.getElementById("menu");

if(nav.style.display==="flex"){
nav.style.display="none";
}else{
nav.style.display="flex";
}

}

document.getElementById("formulario").addEventListener("submit",function(e){

e.preventDefault();

let nombre=document.getElementById("nombre").value;
let telefono=document.getElementById("telefono").value;
let mensaje=document.getElementById("mensaje").value;

let texto=`Hola soy ${nombre}
Telefono: ${telefono}
Mensaje: ${mensaje}`;

let url="https://wa.me/50582032522?text="+encodeURIComponent(texto);

window.open(url);

});