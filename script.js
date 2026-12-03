let resultado = document.getElementById("resultado");
let btnMinijuego = document.getElementById("btnMinijuego");

btnMinijuego.addEventListener("click", elegirMinijuego);

function elegirMinijuego(){

    let elegirJuego = Math.floor(Math.random()*2)+1; // Se calcula, a través del RNG, un número aleatorio (1 o 2) que define el minijuego

    if(elegirJuego == 1){
        location.href = "piedraPapelTijera.html";
    } else if (elegirJuego == 2) {
        location.href = "adivinaNumero.html";
    }
}