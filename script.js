// Nieve decorativa: pequeñas partículas que caen por la pantalla.
const snow = document.querySelector(".snow");
const flakeCount = 42;

for (let i = 0; i < flakeCount; i++) {
  const flake = document.createElement("span");
  flake.className = "flake";
  flake.textContent = Math.random() > 0.5 ? "•" : "❄";
  flake.style.left = `${Math.random() * 100}%`;
  flake.style.opacity = `${0.25 + Math.random() * 0.7}`;
  flake.style.fontSize = `${7 + Math.random() * 12}px`;
  flake.style.animationDuration = `${7 + Math.random() * 12}s`;
  flake.style.animationDelay = `${Math.random() * -18}s`;
  snow.appendChild(flake);
}

// Revela la sorpresa final al pulsar el botón.
const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");

surpriseBtn.addEventListener("click", () => {
  surpriseMessage.hidden = false;
  surpriseBtn.textContent = "Sorpresa desbloqueada ♡";
  surpriseBtn.disabled = true;
  surpriseBtn.setAttribute("aria-expanded", "true");
  surpriseMessage.scrollIntoView({ behavior: "smooth", block: "center" });
});
