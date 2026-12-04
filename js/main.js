const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");
const ramaIzq = document.getElementById("rama-izq");
const ramaDer = document.getElementById("rama-der");

if (menuBtn && menu) {
  menuBtn.addEventListener("click", () => {
    const abierto = menu.classList.toggle("abierto");
    menuBtn.setAttribute("aria-expanded", String(abierto));
    menuBtn.textContent = abierto ? "✕" : "☰";
  });

  menu.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      menu.classList.remove("abierto");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.textContent = "☰";
    });
  });
}

const anioSpan = document.getElementById("anio");
if (anioSpan) {
  anioSpan.textContent = String(new Date().getFullYear());
}

// Movimiento sutil de las ramas laterales al mover el cursor o hacer scroll
const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion && ramaIzq && ramaDer) {
  let mouseX = 0;
  let mouseY = 0;
  let scrollY = 0;
  let rafId = null;

  const actualizarRamas = () => {
    const scrollOffset = Math.min(scrollY * 0.08, 70);
    const tilt = mouseX * 4.5;
    const shiftX = mouseX * 14;
    const shiftY = mouseY * 10;

    ramaIzq.style.transform = `translate3d(${shiftX - 42}px, ${shiftY - scrollOffset * 0.45}px, 0) rotate(${6 + tilt}deg)`;
    ramaDer.style.transform = `translate3d(${-shiftX + 42}px, ${-shiftY + scrollOffset * 0.45}px, 0) scaleX(-1) rotate(${8 - tilt}deg)`;
    rafId = null;
  };

  const programarActualizacion = () => {
    if (!rafId) {
      rafId = window.requestAnimationFrame(actualizarRamas);
    }
  };

  window.addEventListener("pointermove", (e) => {
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    mouseX = (e.clientX / w - 0.5) * 2;
    mouseY = (e.clientY / h - 0.5) * 2;
    programarActualizacion();
  }, { passive: true });

  window.addEventListener("scroll", () => {
    scrollY = window.scrollY || window.pageYOffset || 0;
    programarActualizacion();
  }, { passive: true });
}
