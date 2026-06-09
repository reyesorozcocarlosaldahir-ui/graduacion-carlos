const graduationDate = new Date("July 3, 2026 15:00:00").getTime();

const jokes = [
  "Después de tantas desveladas, tareas y chaclisas... se logró 😮‍💨🎓",
  "Se gradúa Carlos: oficialmente sobrevivió a la universidad.",
  "Me dijeron que sería difícil... tenían razón. Me dijeron que no podría... ahí sí se equivocaron.",
  "Después de tantos años, por fin podré responder: 'Sí, sí terminé la carrera'.",
  "Gracias a Dios, al café y a los trabajos en equipo donde uno hacía todo.",
  "Después de decir 'ya voy a dejar la carrera' como 20 veces... aquí estamos.",
  "Gracias a todos los que preguntaron en cada reunión familiar: '¿y cuándo te gradúas?' Hoy tienen su respuesta.",
  "Por fin llegó el día en que mi familia dejará de preguntarme si todavía sigo estudiando.",
  "Gracias por venir a comprobar que sí terminé la universidad.",
  "Hoy celebramos que sobreviví a la carrera y que mis papás sobrevivieron a pagarla.",
  "Se logró la misión: salir de la universidad con ojeras, pero con estilo.",
  "Hoy no se viene a revisar tareas, hoy se viene a celebrar.",
  "Advertencia: Carlos ya se graduó, favor de no dejarle más tarea.",
  "De estudiante cansado a graduado cansado, pero elegante.",
  "Después de tantos 'mañana lo hago'... increíblemente sí se pudo.",
  "Gracias a quienes siempre confiaron en mí. A los demás, gracias por la motivación extra.",
  "Dicen que la mejor respuesta es el éxito. Hoy vengo a entregar la tarea.",
  "Error 404: ganas de seguir estudiando no encontradas.",
  "El sistema confirma: Carlos pasó a producción."
];

const jokeText = document.getElementById("jokeText");
let jokeIndex = 0;

setInterval(() => {
  jokeIndex = (jokeIndex + 1) % jokes.length;
  jokeText.style.opacity = 0;

  setTimeout(() => {
    jokeText.textContent = jokes[jokeIndex];
    jokeText.style.opacity = 1;
  }, 400);
}, 3500);

const countdown = setInterval(() => {
  const now = new Date().getTime();
  const distance = graduationDate - now;

  if (distance <= 0) {
    clearInterval(countdown);
    document.querySelector(".countdown-section").innerHTML =
      "<h3>🎉 ¡Llegó el gran día! Ahora sí, a celebrar.</h3>";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours.toString().padStart(2, "0");
  document.getElementById("minutes").textContent = minutes.toString().padStart(2, "0");
  document.getElementById("seconds").textContent = seconds.toString().padStart(2, "0");
}, 1000);

// Confeti simple
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

let confettiPieces = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createConfetti() {
  const colors = ["#ffdf6c", "#00d4ff", "#ff4ecd", "#ffffff", "#7cffcb"];

  for (let i = 0; i < 120; i++) {
    confettiPieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      size: Math.random() * 8 + 4,
      speed: Math.random() * 3 + 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360
    });
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confettiPieces.forEach(piece => {
    ctx.save();
    ctx.translate(piece.x, piece.y);
    ctx.rotate(piece.rotation * Math.PI / 180);
    ctx.fillStyle = piece.color;
    ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size);
    ctx.restore();

    piece.y += piece.speed;
    piece.rotation += 2;

    if (piece.y > canvas.height) {
      piece.y = -10;
      piece.x = Math.random() * canvas.width;
    }
  });

  requestAnimationFrame(drawConfetti);
}

createConfetti();
drawConfetti();