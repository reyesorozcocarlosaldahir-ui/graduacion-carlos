(function () {
  "use strict";

  const GRADUATION_DATE = new Date("July 3, 2026 15:00:00").getTime();

  const JOKES = [
    "Yo entrando a la escuela: 😎 | Yo saliendo: 👴",
    "Mi salud mental fue el verdadero proyecto final. 😭",
    "Google y yo obtuvimos este título juntos. 🤝",
    "Mi promedio y yo tuvimos una relación muy tóxica. 💀",
    "Todavía escucho en mi cabeza: ‘jóvenes, para mañana investigan...’",
    "El estrés me acompañó más que algunos compañeros. 😔",
    "Yo no terminé la escuela. La escuela terminó conmigo. ☠️",
    "Este logro está patrocinado por café, ansiedad y fechas límite. ☕",
    "Mis neuronas dieron su vida por este título. 🫡",
    "Graduado oficialmente. Responsable… seguimos investigando. 🔍",
    "Error 404: tareas pendientes no encontradas.",
    "Después de tantos trabajos en equipo, desarrollé poderes para detectar al que no hacía nada. 🤡",
    "Si alguien pregunta por la maestría, se cancela la fiesta. 🚨",
    "Mi computadora vio cosas que ningún ser humano debería ver. 💻",
    "El verdadero examen empieza cuando me pregunten dónde trabajo. 😭"
  ];

  const $ = (selector) => document.querySelector(selector);

  const jokeElement = $("#jokeText");
  let currentJokeIndex = 0;

  if (jokeElement) {
    jokeElement.textContent = JOKES[0];

    setInterval(() => {
      currentJokeIndex = (currentJokeIndex + 1) % JOKES.length;

      jokeElement.style.opacity = "0";
      jokeElement.style.transform = "translateY(8px)";

      setTimeout(() => {
        jokeElement.textContent = JOKES[currentJokeIndex];
        jokeElement.style.opacity = "1";
        jokeElement.style.transform = "translateY(0)";
      }, 300);
    }, 4300);
  }

  const daysEl = $("#days");
  const hoursEl = $("#hours");
  const minutesEl = $("#minutes");
  const secondsEl = $("#seconds");
  const countdownContainer = $("#countdown");

  function updateNumber(element, value) {
    if (!element) return;

    const newValue = String(value);

    if (element.textContent === newValue) return;

    element.style.opacity = "0.55";
    element.style.transform = "translateY(-6px) scale(1.05)";

    setTimeout(() => {
      element.textContent = newValue;
      element.style.opacity = "1";
      element.style.transform = "translateY(0) scale(1)";
    }, 120);
  }

  function updateCountdown() {
    const now = Date.now();
    const distance = GRADUATION_DATE - now;

    if (distance <= 0) {
      if (countdownContainer) {
        countdownContainer.innerHTML = `
          <div class="countdown-finished">
            <h3>🎉 ¡Hoy es el gran día! 🎉</h3>
            <p>Se acabaron las tareas. Empieza la fiesta.</p>
          </div>
        `;
      }

      clearInterval(countdownInterval);
      launchConfettiBurst();
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    updateNumber(daysEl, days);
    updateNumber(hoursEl, String(hours).padStart(2, "0"));
    updateNumber(minutesEl, String(minutes).padStart(2, "0"));
    updateNumber(secondsEl, String(seconds).padStart(2, "0"));
  }

  let countdownInterval;
  updateCountdown();
  countdownInterval = setInterval(updateCountdown, 1000);

  const canvas = $("#confetti-canvas");
  let ctx;
  let width = window.innerWidth;
  let height = window.innerHeight;
  let confettiPieces = [];
  let animationFrame;

  const colors = [
    "#FFD700",
    "#D4AF37",
    "#FFF2A8",
    "#FFFFFF",
    "#FF6B6B",
    "#4ECDC4"
  ];

  function resizeCanvas() {
    if (!canvas) return;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
  }

  function createConfettiPiece(fromTop = true) {
    return {
      x: Math.random() * width,
      y: fromTop ? Math.random() * height - height : height / 2,
      size: Math.random() * 8 + 4,
      speedX: (Math.random() - 0.5) * 1.5,
      speedY: Math.random() * 2.5 + 1.4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 7,
      opacity: Math.random() * 0.6 + 0.4
    };
  }

  function initConfetti(count = 130) {
    confettiPieces = [];

    for (let i = 0; i < count; i++) {
      confettiPieces.push(createConfettiPiece(true));
    }
  }

  function drawConfetti() {
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    confettiPieces.forEach((piece) => {
      ctx.save();
      ctx.globalAlpha = piece.opacity;
      ctx.translate(piece.x, piece.y);
      ctx.rotate((piece.rotation * Math.PI) / 180);
      ctx.fillStyle = piece.color;
      ctx.fillRect(
        -piece.size / 2,
        -piece.size / 2,
        piece.size,
        piece.size * 0.65
      );
      ctx.restore();

      piece.x += piece.speedX;
      piece.y += piece.speedY;
      piece.rotation += piece.rotationSpeed;

      if (piece.y > height + 40) {
        Object.assign(piece, createConfettiPiece(true));
        piece.y = -40;
      }

      if (piece.x > width + 40) piece.x = -40;
      if (piece.x < -40) piece.x = width + 40;
    });

    animationFrame = requestAnimationFrame(drawConfetti);
  }

  function launchConfettiBurst() {
    if (!canvas || !ctx) return;

    for (let i = 0; i < 90; i++) {
      confettiPieces.push({
        x: width / 2,
        y: height / 2,
        size: Math.random() * 9 + 5,
        speedX: (Math.random() - 0.5) * 10,
        speedY: (Math.random() - 0.5) * 10,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        opacity: 1
      });
    }
  }

  if (canvas) {
    ctx = canvas.getContext("2d");

    resizeCanvas();
    initConfetti();

    window.addEventListener("resize", () => {
      resizeCanvas();
      initConfetti();
    });

    drawConfetti();

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrame);
      } else {
        drawConfetti();
      }
    });
  }

  const particlesContainer = $("#particles");

  if (particlesContainer) {
    const particleCount = window.innerWidth < 600 ? 24 : 45;

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("div");

      particle.classList.add("particle");
      particle.style.left = Math.random() * 100 + "%";
      particle.style.width = particle.style.height = Math.random() * 5 + 3 + "px";
      particle.style.animationDelay = Math.random() * 8 + "s";
      particle.style.animationDuration = Math.random() * 7 + 7 + "s";
      particle.style.background = `rgba(212, 175, 55, ${Math.random() * 0.35 + 0.12})`;

      particlesContainer.appendChild(particle);
    }
  }

  const revealElements = document.querySelectorAll(
    ".graduate-box, .event-card, .meme-quote, .countdown-section, .rules-section, .dress-card, .final-message, .footer"
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((element) => observer.observe(element));

  const card = $(".invitation-card");

  if (card) {
    card.addEventListener("mousemove", (event) => {
      if (window.innerWidth < 900) return;

      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const rotateY = ((x / rect.width) - 0.5) * 4;
      const rotateX = ((y / rect.height) - 0.5) * -4;

      card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
    });
  }

  setTimeout(() => {
    launchConfettiBurst();
  }, 900);

})();
