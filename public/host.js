const socket = io();

document
.getElementById("btnCarta")
.addEventListener("click",()=>{

    socket.emit("sacarCarta");

});

socket.on("nuevaCarta",(numero)=>{

    document
    .getElementById("imagenActual")
    .src=`imagenes/${numero}.jpg.png`;

    const historial =
    document.getElementById(
        "historial"
    );

    historial.innerHTML += `
        <img
        src="imagenes/${numero}.jpg.png"
        title="Carta ${numero}">
    `;

});

socket.on("jugadores",(jugadores)=>{

    const lista =
    document.getElementById("listaJugadores");

    lista.innerHTML="";

    jugadores.forEach(j=>{

        lista.innerHTML +=
        `<li>${j.nombre}</li>`;

    });

});


socket.on("ganador",(nombre)=>{

    alert("🏆 Ganador: " + nombre);

});

document
.getElementById("reiniciar")
.addEventListener("click",()=>{

    console.log("Reiniciar presionado");

    socket.emit("reiniciar");

});

socket.on("partidaReiniciada",()=>{

    location.reload();

});
