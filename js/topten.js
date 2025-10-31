'use strict'


$(document).ready(function () {

  // Leemos los datos de la última partida y los convertimos en un JSON
  let ultima_partida = JSON.parse(localStorage.getItem("ultima_partida"));
  const nivel = ultima_partida["nivel"];

  // Cambiamos el nombre de la tabla de TOP TEP dependiendo del nivel
  let titulo_tabla = "TOP TEN NIVEL ";
  switch (nivel) {
    case 1:
      titulo_tabla += "FACIL";
      break;
    case 2:
      titulo_tabla += "MEDIO";
      break;

    case 3:
      titulo_tabla += "DIFICIL";
      break;
    default:
      titulo_tabla += "INDETERMINADO";
      break;
  }
  let h2_titulo = document.getElementById("topten_level");
  h2_titulo.textContent = titulo_tabla;

  // Recuperamos del localStorage las tablas con los datos de los niveles.
  // Si aún no existen las creamos.
  // Lo haremos con la función recuperar_records, que en un futuro
  // se podrá modificar para leer la tabla desde un archivo
  let tabla_topten = localStorage.getItem("tabla_topten");
  if (tabla_topten == null) {
    // No existe la tabla. Creamos una vacia
    tabla_topten = crear_tabla_topten();
  } else {
    // Existe la tabla y la convertimos a JSON
    tabla_topten = JSON.parse(tabla_topten);
  }
  tabla_topten = add_registo_topten(tabla_topten, ultima_partida);

  // Guardamos la tabla en la localstorage
  localStorage.setItem("tabla_topten", JSON.stringify(tabla_topten));


  // Programamos la función de callback para el evento clic en el botón VOLVER A JUGAR
  $("#boton-jugar").click(() => {
    window.location.href = "instrucciones.html";
  });


  // Programamos la función de callback para el evento clic en el botón SALIR
  $("#boton-salir").click(() => {
    window.location.href = "../index.html";
  });

  // Lanzamos un alert con el mensaje sobre cómo ha ido la partida
  let tiempo = ultima_partida.tiempo;
  let mensaje = "";
  if (tiempo == 0) {
    mensaje += "Ha finalizado el tiempo y no has completado el tablero. Te han faltado descubrir " + ultima_partida.parejas + " parejas."
  } else {
    mensaje += "Has descubierto todas las parejas. Te han sobrado " + tiempo + " segundos."
  }
  alert(mensaje);






  /**
     * Función para añadir un tiempo a la tabla (si procede)
     * @param {json} tabla_topten tabla con los actuales records
     * @param {json} ultima_partida datos de la última partida  
    */
  function add_registo_topten(tabla_topten, ultima_partida) {
    // Recuperamos la tabla de tiempos del nivel jugado
    const nivel = ultima_partida["nivel"];
    let tabla = tabla_topten[nivel - 1].tiempos;

    // Añadimos a la tabla la última partida (si procede)
    if (ultima_partida["tiempo"] > 0) {
      tabla = add_tiempo(tabla, ultima_partida);
    }


    // Mostramos la tabla en la web
    refrescar_tabla(tabla);

    // Colocamos la tabla actualizada en tabla_topten
    tabla_topten[nivel - 1].tiempos = tabla;

    // Devolvemos la tabla actualizada
    return tabla_topten;
  }


  /**
     * Función para refrescar los tiempos en la web a partir de la tabla de tiempos
     * @param {json} tabla tabla con los records actualizados
  */
  function refrescar_tabla(tabla) {
    for (let tr = 2; tr <= 6; tr++) {
      document.querySelector('.tabla_topten tr:nth-child(' + tr + ') td:nth-child(1)').textContent = tabla[tr - 2].nombre;
      document.querySelector('.tabla_topten tr:nth-child(' + tr + ') td:nth-child(2)').textContent = tabla[tr - 2].tiempo;
    }
  }



  /**
     * Función para añadir un tiempo a la tabla de tiempos indivicual(si procede)
     * @param {json} tabla tabla con los actuales records
     * @param {json} ultima_partida datos de la última partida  
    */
  function add_tiempo(tabla, ultima_partida) {
    // Sacamos los datos que necesitamos de ultima_partida
    let nombre = ultima_partida.nombre;
    let tiempo = ultima_partida.tiempo;

    // Recorremos la tabla e insertamos si procede el nuevo registro
    // Ordenaremos primero por tiempo de mayor a menor y si el tiempo es 0
    // (han quedado parejas sin descubrir) ordenaremos de menor a mayor 
    // por número de parejas no descubiertas
    for (let i = 0; i < 5; i++) {
      if (tiempo > tabla[i].tiempo) {
        // Insertamos el resistro en la posición actual y desplazamos el
        // actual hacia abajo
        let nombre_aux = tabla[i].nombre;
        let tiempo_aux = tabla[i].tiempo;
        tabla[i].nombre = nombre;
        tabla[i].tiempo = tiempo;
        nombre = nombre_aux;
        tiempo = tiempo_aux;
      }
    }
    return tabla;
  }



  /**
     * Función para crear una tabla de records vacia
     *   
    */
  function crear_tabla_topten() {
    tabla_topten = [
      {
        "nivel": "1",
        "tiempos": [
          { "nombre": "", "tiempo": 0, "parejas": 0 },
          { "nombre": "", "tiempo": 0, "parejas": 0 },
          { "nombre": "", "tiempo": 0, "parejas": 0 },
          { "nombre": "", "tiempo": 0, "parejas": 0 },
          { "nombre": "", "tiempo": 0, "parejas": 0 }
        ]
      },
      {
        "nivel": "2",
        "tiempos": [
          { "nombre": "", "tiempo": 0, "parejas": 0 },
          { "nombre": "", "tiempo": 0, "parejas": 0 },
          { "nombre": "", "tiempo": 0, "parejas": 0 },
          { "nombre": "", "tiempo": 0, "parejas": 0 },
          { "nombre": "", "tiempo": 0, "parejas": 0 }
        ]
      },
      {
        "nivel": "3",
        "tiempos": [
          { "nombre": "", "tiempo": 0, "parejas": 0 },
          { "nombre": "", "tiempo": 0, "parejas": 0 },
          { "nombre": "", "tiempo": 0, "parejas": 0 },
          { "nombre": "", "tiempo": 0, "parejas": 0 },
          { "nombre": "", "tiempo": 0, "parejas": 0 },
        ]
      }
    ]

    return tabla_topten;
  }












})
