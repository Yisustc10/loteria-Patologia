const socket = io();

let nombre = "";

// Entrar al juego
document
.getElementById("btnEntrar")
.addEventListener("click",()=>{

    nombre =
    document
    .getElementById("nombreInput")
    .value
    .trim();

    if(nombre === ""){

        alert(
            "Escribe tu nombre"
        );

        return;
    }

    document
    .getElementById("nombreJugador")
    .innerText =
    "Jugador: " + nombre;

    socket.emit(
        "registrarJugador",
        nombre
    );

    document
    .getElementById("loginJugador")
    .style.display = "none";

});

// Recibir tablero
socket.on("tablero",(tablero)=>{

    console.log(
        "Tablero recibido:",
        tablero
    );

    const div =
    document.getElementById(
        "tablero"
    );

    div.innerHTML = "";

    tablero.forEach(numero=>{

        div.innerHTML += `
        <img
        src="imagenes/${numero}.jpg.png"
        class="carta"
        data-id="${numero}">
        `;

    });

    // Permitir marcar cartas
    document
    .querySelectorAll(".carta")
    .forEach(carta=>{

        carta.addEventListener(
            "click",
            ()=>{

                carta.classList.toggle(
                    "seleccionada"
                );

            }
        );

    });

});

// Mostrar última carta
socket.on("nuevaCarta",(numero)=>{

    document
    .getElementById(
        "ultimaCarta"
    )
    .src =
    `imagenes/${numero}.jpg.png`;

});

// Reiniciar partida
socket.on(
    "partidaReiniciada",
    ()=>{

        location.reload();

    }
);

// Juego terminado
socket.on(
    "juegoFinalizado",
    ()=>{

        document
        .getElementById(
            "btnGane"
        )
        .disabled = true;

        alert(
            "🏁 El juego ha terminado"
        );

    }
);

// Mostrar ganador
socket.on(
    "ganador",
    (nombreGanador)=>{

        alert(
            "🎉 Ganador: "
            + nombreGanador
        );

    }
);


