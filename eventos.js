document.addEventListener('DOMContentLoaded', function() { 

    let contenedor = document.getElementById("contenedorButton");

    contenedor.addEventListener("click", function(){
        alert("Hola! Soy el div");
    })

    let button = document.getElementById("boton");

    button.addEventListener("click", function(event){
        event.stopPropagation();
        alert("Hola!");
    })

});