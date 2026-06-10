const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});
const TOTAL_IMAGENES = 150;

let jugadores = [];
let cartasCantadas = [];
let juegoTerminado = false;

// Generar tablero de 3x3
function generarTablero() {

    let numeros = [];

    while (numeros.length < 9) {

        let n =
        Math.floor(
            Math.random() *
            TOTAL_IMAGENES
        ) + 1;

        if (!numeros.includes(n)) {

            numeros.push(n);

        }

    }

    return numeros;
}

io.on("connection", (socket) => {

    console.log(
        "Jugador conectado:",
        socket.id
    );

    // Registrar jugador
    socket.on(
        "registrarJugador",
        (nombre) => {

            if (
                jugadores.length >= 5
            ) {

                socket.emit(
                    "errorJugador",
                    "La partida está llena"
                );

                return;
            }

            let tablero =
            generarTablero();

            jugadores.push({

                id: socket.id,
                nombre,
                tablero

            });

            socket.emit(
                "tablero",
                tablero
            );

            io.emit(
                "jugadores",
                jugadores
            );

        }
    );

    // Sacar carta
    socket.on("sacarCarta", () => {

    if(juegoTerminado)
        return;

    let disponibles = [];

    for(let i=1;i<=TOTAL_IMAGENES;i++){

        if(!cartasCantadas.includes(i)){

            disponibles.push(i);

        }

    }

    if(disponibles.length===0)
        return;

    let carta =
    disponibles[
        Math.floor(
            Math.random() *
            disponibles.length
        )
    ];

    cartasCantadas.push(carta);

    io.emit(
        "nuevaCarta",
        carta
    );

});

    // Ganador
    socket.on("gane",(nombre)=>{

    if(juegoTerminado)
        return;

    juegoTerminado = true;

    io.emit(
        "ganador",
        nombre
    );

    io.emit(
        "juegoFinalizado"
    );

});

    // Reiniciar partida
   socket.on("reiniciar",()=>{

    cartasCantadas = [];

    juegoTerminado = false;

    io.emit(
        "partidaReiniciada"
    );

});

    // Desconexión
    socket.on(
        "disconnect",
        () => {

            jugadores =
            jugadores.filter(
                j =>
                j.id !== socket.id
            );

            io.emit(
                "jugadores",
                jugadores
            );

            console.log(
                "Jugador desconectado"
            );

        }
    );

});

server.listen(
    3000,
    () => {

        console.log(
            "Servidor iniciado"
        );

        console.log(
            "http://localhost:3000"
        );

    }
);