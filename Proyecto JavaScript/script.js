const palabras = [
  "gato", "perro", "manzana", "elefante", "comida",
  "juego", "carro", "camino", "cielo", "avion",
  "luz", "sol", "luna", "estrella", "piedra",
  "rio", "fuego", "mar", "viento", "roca"
];

let palabraSecreta = "";
let letrasUsadas = [];
let intentos = 0;
let aciertos = 0;

const maxIntentos = 7;

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const wordDisplay = document.getElementById("wordDisplay");
const keyboard = document.getElementById("keyboard");
const message = document.getElementById("message");

function iniciarJuego() {
  palabraSecreta = palabras[Math.floor(Math.random() * palabras.length)].toUpperCase();
  letrasUsadas = [];
  intentos = 0;
  aciertos = 0;
  limpiarCanvas();
  mostrarLineas();
  crearTeclado();
  message.textContent = "";
}

function mostrarLineas() {
  wordDisplay.innerHTML = "";
  for (let i = 0; i < palabraSecreta.length; i++) {
    const span = document.createElement("span");
    span.textContent = "_";
    span.id = "letra-" + i;
    wordDisplay.appendChild(span);
  }
}

function crearTeclado() {
  keyboard.innerHTML = "";
  const abecedario = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
  for (let letra of abecedario) {
    const btn = document.createElement("button");
    btn.textContent = letra;
    btn.addEventListener("click", () => manejarLetra(letra));
    btn.id = "btn-" + letra;
    keyboard.appendChild(btn);
  }
}

function manejarLetra(letra) {
  if (letrasUsadas.includes(letra)) return;

  letrasUsadas.push(letra);
  document.getElementById("btn-" + letra).disabled = true;

  if (palabraSecreta.includes(letra)) {
    for (let i = 0; i < palabraSecreta.length; i++) {
      if (palabraSecreta[i] === letra) {
        document.getElementById("letra-" + i).textContent = letra;
        aciertos++;
      }
    }
    if (aciertos === palabraSecreta.length) {
      finalizarJuego(true);
    }
  } else {
    intentos++;
    dibujarAhorcado(intentos);
    if (intentos === maxIntentos) {
      finalizarJuego(false);
    }
  }
}

function finalizarJuego(gano) {
  const botones = document.querySelectorAll("#keyboard button");
  botones.forEach(btn => btn.disabled = true);

  if (gano) {
    message.textContent = `¡Ganaste! Adivinaste la palabra "${palabraSecreta}" en ${intentos} intentos.`;
  } else {
    message.textContent = `¡Perdiste! La palabra era "${palabraSecreta}".`;
  }
}


function limpiarCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  ctx.beginPath();
  ctx.moveTo(50, 250);
  ctx.lineTo(250, 250);
  ctx.moveTo(100, 250);
  ctx.lineTo(100, 50);
  ctx.lineTo(200, 50);
  ctx.lineTo(200, 70);
  ctx.stroke();
}

function dibujarAhorcado(paso) {
  ctx.lineWidth = 2;
  ctx.beginPath();
  switch (paso) {
    case 1: 
      ctx.arc(200, 90, 20, 0, Math.PI * 2);
      break;
    case 2:
      ctx.moveTo(200, 110);
      ctx.lineTo(200, 170);
      break;
    case 3: 
      ctx.moveTo(200, 170);
      ctx.lineTo(180, 210);
      break;
    case 4: 
      ctx.moveTo(200, 170);
      ctx.lineTo(220, 210);
      break;
    case 5: 
      ctx.moveTo(200, 130);
      ctx.lineTo(170, 150);
      break;
    case 6: 
      ctx.moveTo(200, 130);
      ctx.lineTo(230, 150);
      break;
    case 7:
      ctx.moveTo(190, 85);
      ctx.lineTo(195, 95);
      ctx.moveTo(195, 85);
      ctx.lineTo(190, 95);

      ctx.moveTo(205, 85);
      ctx.lineTo(210, 95);
      ctx.moveTo(210, 85);
      ctx.lineTo(205, 95);
      break;
  }
  ctx.stroke();
}


window.onload = iniciarJuego;
