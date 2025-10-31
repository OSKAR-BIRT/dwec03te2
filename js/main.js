'use strict'

$(document).ready(function () {

  // Cargamos en Local Storage el JSON con los datos de usuario y contraseña
  cargarUsuariosEnLocalStorage();
  
  // Inicializar eventos el formularios
  $("#boton-entrar").on('click', comprobarUsuario);

  // Función que comprueba si el usuario está correctamente metido
  function comprobarUsuario() {
    let usuario = $("#usuario").val();
    let password = $("#password").val();
    let usuariosValidos = JSON.parse(localStorage.getItem('usuarios'));
    let validacionOK = false;
    let usuarioSeleccionado = -1;
    for (let i = 0; i < usuariosValidos.length; i++) {
      if (usuariosValidos[i]['usuario'] == usuario) {
        if (usuariosValidos[i]['contraseña'] == password) {
          validacionOK = true;
          usuarioSeleccionado = i;
        }
      }
    }
    if (validacionOK) {
      // Cargamos en la LocalStorage los datos del usuario elegido, dejando un campo para el nivel de juego seleccionddo,
      // que inicializamos a 0 y saltamos a la página de instrucciones
      let user = [usuariosValidos[usuarioSeleccionado].id, usuariosValidos[usuarioSeleccionado].nombre, usuariosValidos[usuarioSeleccionado].apellido, 0];
      localStorage.setItem("usuario", JSON.stringify(user));
      window.location.href = "./components/instrucciones.html";
    } else {
      alert("Usuario o password erróneos");
    };
  }

  /* Esta función carga los usuarios del json usuariosJSON en LocalStorage 
    Cuando se amplie el programa y dichos datos se lean desde un archivo JSON
    sólo hay que modificar esta función, sin tocar el resto del código */
  function cargarUsuariosEnLocalStorage() {

    // Generamos "a mano" el JSON con los usuarios. En versiones mejoradas se leerían desde un archivo
    var usuariosJSON = [{ "id": 1, "nombre": "Iker", "apellido": "Arana", "usuario": "iarana", "contraseña": "1234Abcd" },
    { "id": 2, "nombre": "Ander", "apellido": "Goikoetxea", "usuario": "agoikoetxea", "contraseña": "5678Efgh" },
    { "id": 3, "nombre": "Jokin", "apellido": "Olano", "usuario": "jolano", "contraseña": "9012Ijkl" }]

    // Cargamos usuarioJSON en la Local Storage
    let usuarios = JSON.stringify(usuariosJSON);
    localStorage.setItem("usuarios", usuarios);
  }


})