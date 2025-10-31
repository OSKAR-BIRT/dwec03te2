'use strict'


$(document).ready(function () {
  // Variables globales que se usarán en el juego
  let cartas_volteadas = 0;
  let carta1;
  let carta2;
  let parejas_restantes;
  let tiempo_restante;


  // Recuperamos los datos del usuario registrado:
  let usuario = localStorage.getItem("usuario");
  let usuarioJSON = JSON.parse(usuario);
  const nombre = usuarioJSON[1].toUpperCase();
  const nivel = usuarioJSON[3];

  // Creamos el tablero y lo inicializamos dependiendo del nivel elegido
  let tablero = generar_tablero(nivel);

  // Modificamos las cartas que hay en el html con la disposición del tablero
  repartir_cartas(tablero);

  // Personalizamos la parte de la pantalla donde tiene que aparecer 
  // el nivel elegido de juego y el temporizador regresivo. El tiempo será
  // de 60 segundos en el nivel 1, 120 segundos en el nivel 2 y 180 segundos en el nivel 3
  let reloj = document.getElementById('tiempo');
  iniciarCuentaRegresiva(30 * nivel, reloj);
  let indicador_nivel = document.getElementById('nivel');
  indicador_nivel.textContent = nivel;

  // Programamos la función de callback para el evento clic en el botón RESET
  $("#boton-reset").click(() => {
    location.reload(true);
  });


  // Programamos la función de callback para el evento clic en el botón SALIR
  $("#boton-salir").click(() => {
    window.location.href = "../index.html";
  });






  /**
   * Función para finalizar la partida y pasar a la pantalla de TOP TEN
   * @param {string} motivo de la finalización (fin del juego, fin del tiempo o pulsar botón)  
  */  
  function finalizar_partida(motivo) {
    // Creamos el JSON con los datos que se subirán al local Storage para pasar datos
    // a la página TOPTEN
    let info_partida = {
      "motivo": motivo, 
      "nombre": nombre, 
      "nivel": nivel,
      "tiempo": tiempo_restante, 
      "parejas": parejas_restantes
    };
    let info_para_topten = JSON.stringify(info_partida);
    localStorage.setItem("ultima_partida", info_para_topten);

    // Mostramos un alert con el motivo de finalización de la partida
    let mensaje = "Partida finalizada ";
    if (motivo == "PAREJAS") {
      mensaje += "por haber descubierto todas las parejas.";
    } else if (motivo == "TIEMPO") {
      mensaje += "por agotarse el tiempo de juego.";
    } else if (motivo == "SALIR") {
      mensaje += "por haber pulsado el botón SALIR";
    } else {
      mensaje += "por motivo desconocido."
    }
    alert(mensaje);
    window.location.href = "../components/topten.html";
  }


  /**
   * Función para repartir las cartas en el tablero
   * @param {Array(3)}} tablero - array de 3x8 con la distribución de cartas y huecos en el tablero.
   */
  function repartir_cartas(tablero) {
    const cartas = document.querySelectorAll('.hueco_carta img');
    cartas.forEach(carta => {
      // Accedemos al Id del div padre del elemento img y consultamos en el array tablero
      // si esa posición tiene que tener carta o no.
      let id_padre = carta.parentElement.id;
      const fila = id_padre[0];
      const columna = id_padre[1];
      const numeral = tablero[fila][columna];
      // Si el Id del div que contiene el hueco se corresponde con un hueco ocupado,
      // asignamos los datos para que aparezca la carta, inicialmente boca abajo,
      // y le asignamos un Event Listener para poder voltearla.
      if (numeral != 0) {
        carta.carta = "../img/carta" + numeral + ".png";
        carta.src = "../img/carta_reverso.png";
        carta.alt = "reverso";
        carta.addEventListener('click', function () {
          girarCarta(this);
        });
      }
    });


  }





  /**
   * Función para alternar entre el reverso y la cara de una carta.
   * @param {HTMLImageElement} imgElemento - El elemento <img> sobre el que se ha hecho clic.
   */
  async function girarCarta(imgElemento) {
    // Rutas temporales para hacer pruebas
    let ruta_de_la_cara = imgElemento.carta;
    let ruta_del_reverso = '../img/carta_reverso.png';
    let posicion_actual = imgElemento.getAttribute('alt');

    // 2. Lógica para alternar la imagen
    // El método .includes() es mejor que .endsWith() para URLs completas del navegador
    if (posicion_actual == 'reverso') {
      // Si está el reverso, cambiar a la cara
      imgElemento.src = ruta_de_la_cara;
      imgElemento.alt = "cara";
      if (cartas_volteadas == 0) {
        // No había otra carta volteada. Registramos esta carta
        cartas_volteadas++;
        carta1 = imgElemento;
      }
      else {
        // Había otra carta volteada. Registramos esta carta y dejamos un segundo
        // de margen para ver la nueva carta volteada
        cartas_volteadas--;
        carta2 = imgElemento;
        await esperar(500);

        // Comparamos si las dos cartas son iguales. En caso afirmativo registramos
        // una pareja nueva y eliminamos las cartas del tablero. En caso contrario
        // volvemos a poner ambas cartas boca abajo.
        if (carta1.src == carta2.src) {
          carta1.src = "";
          carta1.alt = "";
          carta1.carta = "";
          carta2.src = "";
          carta2.alt = "";
          carta2.carta = "";
          parejas_restantes--;
          if (parejas_restantes == 0) {
            finalizar_partida("PAREJAS");
          }
        }
        else {
          carta1.src = "../img/carta_reverso.png";
          carta1.alt = "reverso";
          carta2.src = "../img/carta_reverso.png";
          carta2.alt = "reverso";
        }
      }
    }




  }



  /**
* Inicia un cronómetro de cuenta regresiva.
* @param {number} duracionSegundos - La duración inicial en segundos.
* @param {HTMLElement} elementoDisplay - El elemento donde se mostrará el tiempo.
*/
  function iniciarCuentaRegresiva(duracionSegundos, elementoDisplay) {
    //Usamos la función global tiempo_restante para registrar el tiempo resptante
    tiempo_restante = duracionSegundos;

    // Función para actualizar el display y el tiempo
    const actualizarCronometro = () => {
      // 1. Calcular minutos y segundos
      // Math.floor() asegura que obtenemos el número entero de minutos
      const minutos = Math.floor(tiempo_restante / 60);
      const segundos = tiempo_restante % 60;

      // 2. Formatear para que siempre tenga dos dígitos
      const displayMinutos = String(minutos).padStart(2, '0');
      const displaySegundos = String(segundos).padStart(2, '0');

      // 3. Mostrar el tiempo en el elemento HTML
      elementoDisplay.textContent = `${displayMinutos}:${displaySegundos}`;

      // 4. Lógica de parada
      if (tiempo_restante <= 0) {
        clearInterval(timerInterval); // Detiene la ejecución repetida
        elementoDisplay.textContent = "GAME OVER";
        finalizar_partida("TIEMPO");
        return; // Salir de la función de actualización
      }

      // 5. Reducir el tiempo en 1 segundo
      tiempo_restante--;
    };

    // Llamar a la función inmediatamente para mostrar el tiempo inicial
    actualizarCronometro();

    // Configurar un intervalo que llama a la función cada 1000 milisegundos (1 segundo)
    const timerInterval = setInterval(actualizarCronometro, 1000);

  }




  /**
   * Función para crear el tablero.
   * @param {int} nivel - El nivel de juego que se quiere.
   */
  function generar_tablero(nivel) {
    // Creamos un array donde vamos a colocar las cartas. El tablero tendrá
    // un tamaño de 3 filas x 8 columnas, pero dependiendo del nivel parte de 
    // dichos huecos estarán vacios. Inicialmente todas las casillas estarán vacias.
    let tablero = [[0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0]]

    // creamos la variable mazo_cartas y la inicializamos dependiendo del nivel. Después barajamos para desordenar
    let mazo_cartas;
    if (nivel == 1)
      mazo_cartas = ['01', '01', '02', '02', '03', '03', '04', '04'];
    else if (nivel == 2)
      mazo_cartas = ['01', '01', '02', '02', '03', '03', '04', '04', '05', '05', '06', '06', '07', '07', '08', '08', '09', '09'];
    else
      mazo_cartas = ['01', '01', '02', '02', '03', '03', '04', '04', '05', '05', '06', '06', '07', '07', '08', '08', '09', '09', '10', '10', '11', '11', '12', '12'];
    mazo_cartas.sort(() => Math.random() - 0.5);

    // Colocamos cada carta en el tablero: en el nivel 1 en la parte central de las dos primeras filas,
    // en el nivel dos todas las posiciones menos la primera y última columna y en el nivel 3 todas las posiciones
    // Las posiciones vacias quedarán con el número 0
    if (nivel == 1) {
      tablero[0][2] = mazo_cartas[0];
      tablero[0][3] = mazo_cartas[1];
      tablero[0][4] = mazo_cartas[2];
      tablero[0][5] = mazo_cartas[3];
      tablero[1][2] = mazo_cartas[4];
      tablero[1][3] = mazo_cartas[5];
      tablero[1][4] = mazo_cartas[6];
      tablero[1][5] = mazo_cartas[7];
      parejas_restantes = 4;
    }
    else if (nivel == 2) {
      tablero[0][1] = mazo_cartas[0];
      tablero[0][2] = mazo_cartas[1];
      tablero[0][3] = mazo_cartas[2];
      tablero[0][4] = mazo_cartas[3];
      tablero[0][5] = mazo_cartas[4];
      tablero[0][6] = mazo_cartas[5];
      tablero[1][1] = mazo_cartas[6];
      tablero[1][2] = mazo_cartas[7];
      tablero[1][3] = mazo_cartas[8];
      tablero[1][4] = mazo_cartas[9];
      tablero[1][5] = mazo_cartas[10];
      tablero[1][6] = mazo_cartas[11];
      tablero[2][1] = mazo_cartas[12];
      tablero[2][2] = mazo_cartas[13];
      tablero[2][3] = mazo_cartas[14];
      tablero[2][4] = mazo_cartas[15];
      tablero[2][5] = mazo_cartas[16];
      tablero[2][6] = mazo_cartas[17];
      parejas_restantes = 9;
    }
    else {
      tablero[0][0] = mazo_cartas[0];
      tablero[0][1] = mazo_cartas[1];
      tablero[0][2] = mazo_cartas[2];
      tablero[0][3] = mazo_cartas[3];
      tablero[0][4] = mazo_cartas[4];
      tablero[0][5] = mazo_cartas[5];
      tablero[0][6] = mazo_cartas[6];
      tablero[0][7] = mazo_cartas[7];
      tablero[1][0] = mazo_cartas[8];
      tablero[1][1] = mazo_cartas[9];
      tablero[1][2] = mazo_cartas[10];
      tablero[1][3] = mazo_cartas[11];
      tablero[1][4] = mazo_cartas[12];
      tablero[1][5] = mazo_cartas[13];
      tablero[1][6] = mazo_cartas[14];
      tablero[1][7] = mazo_cartas[15];
      tablero[2][0] = mazo_cartas[16];
      tablero[2][1] = mazo_cartas[17];
      tablero[2][2] = mazo_cartas[18];
      tablero[2][3] = mazo_cartas[19];
      tablero[2][4] = mazo_cartas[20];
      tablero[2][5] = mazo_cartas[21];
      tablero[2][6] = mazo_cartas[22];
      tablero[2][7] = mazo_cartas[23];
      parejas_restantes = 12;
    }
    return tablero;
  }



  function esperar(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
  }

});