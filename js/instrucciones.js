'use strict'


$(document).ready(function () {

    // Recuperamos los datos del usuario registrado:
    let usuario = localStorage.getItem("usuario");
    let usuarioJSON = JSON.parse(usuario);
    let nombreUsuario = usuarioJSON[1].toUpperCase();

    // Personalizamos el h2 donde se pide el nivel con el nombre del usuario:
    let texto = document.getElementById('elegirNivel').textContent;
    let nuevoTexto = nombreUsuario + ", " + texto;
    document.getElementById('elegirNivel').textContent = nuevoTexto;


    // Programamos la función de callback para el evento clic en el botón jugar
    $("#boton_jugar").click( (e) => {
        let nivel_juego = 0;
        const opcionSeleccionada = document.querySelector('input[name="nivel"]:checked');
        if (opcionSeleccionada) {
            // Si entremos en esta rama del if es porque hay un selector de radio marcado
            const valor = opcionSeleccionada.value;
            if (valor == 'facil') {
                nivel_juego = 1;
            } else if (valor == 'medio') {
                nivel_juego = 2;
            } else if (valor == 'dificil') {
                nivel_juego = 3;
            }
            // Añadimos el nivel de juego al JSON del usuario, lo pasamos a string y actualizamos el Local Storage
            usuarioJSON[3] = nivel_juego;
            usuario = JSON.stringify(usuarioJSON);
            localStorage.setItem('usuario', usuario);
            // Cargamos la página con el tablero de juego
            window.location.href = "tablero.html";
        } else {
            // Si entramos en el else es que no hay ningún selector de radio marcado
            alert('Tienes que elegir un nivel para iniciar el juego.');
        }

    });


})