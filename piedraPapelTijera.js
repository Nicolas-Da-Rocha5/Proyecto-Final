// Variables

    // Variables de los Botones

        let btnInicioJuego = document.getElementById("btnIniciarJuego");
        let btnPiedra = document.getElementById("btnPiedraJ1");
        let btnPapel = document.getElementById("btnPapelJ1");
        let btnTijera = document.getElementById("btnTijeraJ1");
        let btnPiedraJ2 = document.getElementById("btnPiedraJ2");
        let btnPapelJ2 = document.getElementById("btnPapelJ2");
        let btnTijeraJ2 = document.getElementById("btnTijeraJ2");

    // Variables del Temporizador

        const tiempoTurno = 16;   // El temporizador tiene un total de 16 segundos (16000 milisegundos)
        const tiempoVolver = 6;   // El temporizador tiene un total de 6 segundos (6000 milisegundos)
        let temporizador = null;
        let segundosRestantes = tiempoTurno;
        let tiempoRestanteTexto = document.getElementById("tiempoRestanteTexto");

    // Variables Extras

        let eleccionJugador1 = 0; 
        let eleccionJugador2 = 0;
        let rondaJuego = 1;
        let turnoJugador = 1;
        let contadorPuntajeJ1 = 0;
        let contadorPuntajeJ2 = 0;
        let contadorPuntajeTextoJ1 = document.getElementById("contadorPuntajeTextoJ1");
        let contadorPuntajeTextoJ2 = document.getElementById("contadorPuntajeTextoJ2");
        let juegoTerminado = document.getElementById("juegoTerminado"); 
        let ganadorFinal = document.getElementById("ganadorFinal"); // Indica el ganador final en base al puntaje al terminar las tres rondas

// Botones

    btnInicioJuego.addEventListener("click", inicioJuego);
    btnPiedra.addEventListener("click", funcionPiedra);
    btnPapel.addEventListener("click", funcionPapel);
    btnTijera.addEventListener("click", funcionTijera);
    btnPiedraJ2.addEventListener("click", funcionPiedra);
    btnPapelJ2.addEventListener("click", funcionPapel);
    btnTijeraJ2.addEventListener("click", funcionTijera);
 
    // Si el juego no se inicia, los botones permanecen desactivados para que no puedan ser utilizados

        btnPiedra.disabled = true;
        btnPapel.disabled = true;
        btnTijera.disabled = true;
        btnPiedraJ2.disabled = true;
        btnPapelJ2.disabled = true;
        btnTijeraJ2.disabled = true;

// Funcion pausarTemporizador

function pausarTemporizador(){
    clearInterval(temporizador); // Detiene el intervalo que se está ejecutando, deteniendo el reloj en el proceso para que luego se pueda volver a utilizar
    temporizador = null; // Mantiene la variable creada, sin embargo, no le brinda ningún valor

    if ((turnoJugador == 1) && (eleccionJugador1 == 0)){ // Si en el turno del jugador 1 este no elige, se cambia de turno y se vuelve a iniciar el juego 
        turnoJugador = 2;
        inicioJuego();
    } else if ((turnoJugador == 2) && (eleccionJugador2 == 0)){ // Si en el turno del jugador 2 este no elige, se cambia de turno y se calcula el ganador 
        turnoJugador = 1;
        elegirGanador();
    }
}

function inicioJuego(){

    if (rondaJuego == 1){
        document.getElementById("rondaTexto").innerHTML = "Ronda: 01 de 03";
    } else if (rondaJuego == 2){
        document.getElementById("rondaTexto").innerHTML = "Ronda: 02 de 03";
    } else {
        document.getElementById("rondaTexto").innerHTML = "Ronda: 03 de 03";
    }

    if (turnoJugador == 1){

        document.getElementById("turnoJugadorTexto").innerHTML = "Turno del Jugador 1";
        
        // Si es el turno del jugador 1, sus botones se habilitan para que pueda elegir 

            btnPiedra.disabled = false;
            btnPapel.disabled = false;
            btnTijera.disabled = false;

        // En el turno del jugador 1, los botones del jugador 2 se mantienen desactivados

            btnPiedraJ2.disabled = true;
            btnPapelJ2.disabled = true;
            btnTijeraJ2.disabled = true;

        segundosRestantes = tiempoTurno; // Los segundos del temporizador se definen en 16 segundos, ideal para que el jugador sea capaz de pensar y decidir entre Piedra, Papel o Tijera

        temporizador = setInterval(()=>{ // Se establece el intervalo, el cual fue definido con 800 milisegundos

            segundosRestantes--; // Se resta un segundo al contador
            tiempoRestanteTexto.innerHTML = `El tiempo restante es: ${segundosRestantes} segundos`;

            if(segundosRestantes <=0){ // Cuando termina el contador, se detiene el intervalo
                pausarTemporizador();
            }
        
        }, 800); // Cada 800 milisegundos se descuenta 1 segundo al contador

    } else if (turnoJugador == 2){

        document.getElementById("turnoJugadorTexto").innerHTML = "Turno del Jugador 2";

        // Si es el turno del jugador 2, sus botones se habilitan para que pueda elegir 
            btnPiedraJ2.disabled = false;
            btnPapelJ2.disabled = false;
            btnTijeraJ2.disabled = false;

        // En el turno del jugador 2, los botones del jugador 1 se mantienen desactivados

            btnPiedra.disabled = true;
            btnPapel.disabled = true;
            btnTijera.disabled = true;

        segundosRestantes = tiempoTurno; // Los segundos del temporizador se definen en 16 segundos, ideal para que el jugador sea capaz de pensar y decidir entre Piedra, Papel o Tijera

    
        temporizador = setInterval(() => { // Se establece el intervalo, el cual fue definido con 800 milisegundos
            segundosRestantes--; // Se resta un segundo al contador
            tiempoRestanteTexto.innerHTML = `El tiempo restante es: ${segundosRestantes} segundos`;

            if(segundosRestantes <= 0){ // Cuando termina el contador, se detiene el intervalo
                pausarTemporizador();
            }

        }, 800); // Cada 800 milisegundos se descuenta 1 segundo al contador

    }

}

function funcionPiedra(){

    if(turnoJugador == 1){

        btnPiedra.disabled = true;
        btnPapel.disabled = true;
        btnTijera.disabled = true;

        eleccionJugador1 = 1;
        pausarTemporizador();
        segundosRestantes = tiempoVolver; // Los segundos del temporizador se definen en 16 segundos, ideal para que se pueda cambiar de turno y/o de ronda
        
        temporizador = setInterval(()=>{
            segundosRestantes--;
            tiempoRestanteTexto.innerHTML = `El siguiente turno empezara en: ${segundosRestantes} segundos`;

            if (segundosRestantes <=0){
                pausarTemporizador();
                turnoJugador = 2;
                inicioJuego();
            }
            
        }, 800);

    } else if (turnoJugador == 2){

        btnPiedraJ2.disabled = true;
        btnPapelJ2.disabled = true;
        btnTijeraJ2.disabled = true;

        eleccionJugador2 = 1;
        elegirGanador();

    }


}

function funcionPapel(){

    if(turnoJugador == 1){

        btnPiedra.disabled = true;
        btnPapel.disabled = true;
        btnTijera.disabled = true;

        eleccionJugador1 = 2;
        pausarTemporizador();
        segundosRestantes = tiempoVolver;

        temporizador = setInterval(()=>{
            segundosRestantes--;
            tiempoRestanteTexto.innerHTML = `El siguiente turno empezara en: ${segundosRestantes} segundos`;

            if (segundosRestantes <=0){
                pausarTemporizador();
                turnoJugador = 2;
                inicioJuego();
            }
            
        }, 800);

    } else if (turnoJugador == 2){

        btnPiedraJ2.disabled = true;
        btnPapelJ2.disabled = true;
        btnTijeraJ2.disabled = true;

        eleccionJugador2 = 2;
        elegirGanador();

    }

}

function funcionTijera(){

    if(turnoJugador == 1){

        btnPiedra.disabled = true;
        btnPapel.disabled = true;
        btnTijera.disabled = true;

        eleccionJugador1 = 3;
        pausarTemporizador();
        segundosRestantes = tiempoVolver;

        temporizador = setInterval(()=>{
            segundosRestantes--;
            tiempoRestanteTexto.innerHTML = `El siguiente turno empezara en: ${segundosRestantes} segundos`;

            if (segundosRestantes <=0){
                pausarTemporizador();
                turnoJugador = 2;
                inicioJuego();
            }
            
        }, 800);

    } else if (turnoJugador == 2){

        btnPiedraJ2.disabled = true;
        btnPapelJ2.disabled = true;
        btnTijeraJ2.disabled = true;

        eleccionJugador2 = 3;
        elegirGanador();

    }

}

function elegirGanador(){

    clearInterval(temporizador);
    temporizador = null;

    if(eleccionJugador1 == eleccionJugador2){ // Posibilidad 1: Empate
        ganadorFinal.innerHTML = "No hay ganador, hubo un empate";
        contadorPuntajeJ1 = contadorPuntajeJ1 + 1;
    } else if ((eleccionJugador1 == 1) && (eleccionJugador2 == 3)){ // Posibilidad 2: Piedra vs Tijera (Ganador: Jugador 1)
        ganadorFinal.innerHTML = "El ganador es el Jugador 1";
        contadorPuntajeJ1 = contadorPuntajeJ1 + 1;
        contadorPuntajeTextoJ1.innerHTML = contadorPuntajeJ1;
    } else if ((eleccionJugador1 == 2) && (eleccionJugador2 == 1)){ // Posibilidad 3: Papel vs Piedra (Ganador: Jugador 1)
        ganadorFinal.innerHTML = "El ganador es el Jugador 1";
        contadorPuntajeJ1 = contadorPuntajeJ1 + 1;
        contadorPuntajeTextoJ1.innerHTML = contadorPuntajeJ1;
    } else if ((eleccionJugador1 == 3) && (eleccionJugador2 == 2)){ // Posibilidad 4: Tijera vs Papel (Ganador: Jugador 1)
        ganadorFinal.innerHTML = "El ganador es el Jugador 1";
        contadorPuntajeJ1 = contadorPuntajeJ1 + 1;
        contadorPuntajeTextoJ1.innerHTML = contadorPuntajeJ1;
    } else if (eleccionJugador2 == 0){ // Posibilidad 5: El Jugador 2 no ha elegido (Ganador: Jugador 1)
        ganadorFinal.innerHTML = "El ganador es el Jugador 1";
        contadorPuntajeJ1 = contadorPuntajeJ1 + 1;
        contadorPuntajeTextoJ1.innerHTML = contadorPuntajeJ1;
    } else if ((eleccionJugador1 == 3) && (eleccionJugador2 == 1)){ // Posibilidad 6: Tijera vs Piedra (Ganador: Jugador 2)
        ganadorFinal.innerHTML = "El ganador es el Jugador 2";
        contadorPuntajeJ2 = contadorPuntajeJ2 + 1;
        contadorPuntajeTextoJ2.innerHTML = contadorPuntajeJ2;
    } else if ((eleccionJugador1 == 1) && (eleccionJugador2 == 2)){ // Posibilidad 7: Piedra vs Papel (Ganador: Jugador 2)
        ganadorFinal.innerHTML = "El ganador es el Jugador 2";
        contadorPuntajeJ2 = contadorPuntajeJ2 + 1;
        contadorPuntajeTextoJ2.innerHTML = contadorPuntajeJ2;
    } else if ((eleccionJugador1 == 2) && (eleccionJugador2 == 3)){ // Posibilidad 8: Papel vs Tijera (Ganador: Jugador 2)
        ganadorFinal.innerHTML = "El ganador es el Jugador 2";
        contadorPuntajeJ2 = contadorPuntajeJ2 + 1;
        contadorPuntajeTextoJ2.innerHTML = contadorPuntajeJ2;
    } else if (eleccionJugador1 == 0){ // Posibilidad 9: El jugador 1 no ha elegido (Ganador: Jugador 2)
        ganadorFinal.innerHTML = "El ganador es el Jugador 2";
        contadorPuntajeJ2 = contadorPuntajeJ2 + 1;
        contadorPuntajeTextoJ2.innerHTML = contadorPuntajeJ2;
    }

    if (rondaJuego == 1){

        segundosRestantes = tiempoVolver;

        temporizador = setInterval(() =>{
            segundosRestantes--;
            tiempoRestanteTexto.innerHTML = `La siguiente ronda empezara en ${segundosRestantes} segundos`;

            if (segundosRestantes <=0){
                clearInterval(temporizador);
                ganadorFinal.innerHTML = null;
                temporizador = null;
                turnoJugador = 1;
                rondaJuego = 2;
                inicioJuego();
            }
        }, 800);

    } else if (rondaJuego == 2){
    
        segundosRestantes = tiempoVolver;

        temporizador = setInterval(() =>{
            segundosRestantes--;
            tiempoRestanteTexto.innerHTML = `La siguiente ronda empezara en ${segundosRestantes} segundos`;

            if (segundosRestantes <=0){
                clearInterval(temporizador);
                temporizador = null;
                ganadorFinal.innerHTML = null;
                eleccionJugador1 = 0;
                eleccionJugador2 = 0;
                turnoJugador = 1;
                rondaJuego = 3;
                inicioJuego();
            }
        }, 800);

    } else if (rondaJuego == 3){

        if (contadorPuntajeJ1 == contadorPuntajeJ2){
            juegoTerminado.innerHTML = "No hubo ganador, hubo un empate";
        } else if (contadorPuntajeJ1 > contadorPuntajeJ2){
            juegoTerminado.innerHTML = "El ganador es el Jugador 1";
        } else {
            juegoTerminado.innerHTML = "El ganador es el Jugador 2";
        }

        segundosRestantes = tiempoVolver;

        temporizador = setInterval(()=>{
            segundosRestantes--;
            tiempoRestanteTexto.innerHTML = `El juego ha terminado, sera redirigido a la pagina principal en ${segundosRestantes} segundos`;
            
            if(segundosRestantes <=0){
                clearInterval(temporizador);
                temporizador = null;
                location.href = "index.html"; // Redirecciona a la página principal tras haber pasado 6 segundos de espera
            }
        }, 800);


    }

}