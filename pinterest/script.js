alert("bienvenido a mi pinterest    ");


document.addEventListener("DOMContentLoaded", function() {

    const botonesGuardar = document.querySelectorAll(".btn-guardar");

    botonesGuardar.forEach(function(boton) {

        boton.addEventListener("click", function() {

            alert("¡GUARDADO!");

        });

    });

});


