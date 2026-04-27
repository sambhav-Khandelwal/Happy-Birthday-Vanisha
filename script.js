const surpriseBtn = document.getElementById("surpriseBtn");
const wishButtons = document.querySelectorAll(".wish");
const wishText = document.getElementById("wishText");
const bgMusic = document.getElementById("bgMusic");

const wishes = [
  "May this year bring you the kind of happiness that stays quietly in your heart.",
  "May you win in every place where you have worked silently and hoped deeply.",
  "May your mind feel lighter, your days feel softer, and your heart feel protected.",
  "May your life always have enough cake, laughter, photos, and people who love you properly."
];

function createConfetti() {
  const colors = ["#ff4f7b", "#c9184a", "#ffe4ee", "#dff8ff", "#ffffff"];

  for (let i = 0; i < 80; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = `${Math.random() * 0.45}s`;
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 3000);
  }
}

function startBackgroundMusic() {
  if (!bgMusic) return;

  bgMusic.volume = 0.45;
  const playAttempt = bgMusic.play();

  if (playAttempt && typeof playAttempt.catch === "function") {
    playAttempt.catch(() => {
      // Browsers often block autoplay until the first user interaction.
    });
  }
}

["click", "touchstart", "keydown"].forEach((eventName) => {
  window.addEventListener(eventName, startBackgroundMusic, { once: true });
});

window.addEventListener("load", startBackgroundMusic);

surpriseBtn.addEventListener("click", () => {
  createConfetti();
  surpriseBtn.textContent = "Love you Gunnu 💖";
  setTimeout(() => {
    surpriseBtn.textContent = "Click for surprise ✨";
  }, 2200);
});

wishButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    wishButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    wishText.textContent = wishes[index];
  });
});
