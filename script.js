const layer = document.querySelector(".hearts");

function spawnHeart() {
  const h = document.createElement("div");
  h.className = "heart";

  // posición horizontal
  const left = Math.random() * 100; // vw

  // tamaño
  const size = 10 + Math.random() * 16; // px

  // duración de subida
  const dur = 4 + Math.random() * 5; // segundos

  // “deriva” lateral (un pequeño movimiento)
  const drift = (Math.random() * 40 - 20).toFixed(2); // px

  h.style.left = `${left}vw`;
  h.style.bottom = `-30px`;
  h.style.width = `${size}px`;
  h.style.height = `${size}px`;
  h.style.opacity = (0.45 + Math.random() * 0.5).toFixed(2);
  h.style.animationDuration = `${dur}s`;

  // truquito: aplicamos drift con translateX usando CSS variable (sin complicarte)
  h.style.setProperty("--drift", `${drift}px`);

  // reemplazamos la animación para que suba con drift
  h.animate(
    [
      { transform: "translate(0, 0) rotate(45deg)", opacity: h.style.opacity },
      { transform: `translate(${drift}px, -120vh) rotate(45deg)`, opacity: 0 }
    ],
    { duration: dur * 1000, easing: "linear", fill: "forwards" }
  );

  layer.appendChild(h);
  setTimeout(() => h.remove(), dur * 1000);
}

// Corazones constantes
setInterval(spawnHeart, 280);

// Un mini “burst” inicial para que se vea vivo al abrir
for (let i = 0; i < 18; i++) setTimeout(spawnHeart, i * 80);
