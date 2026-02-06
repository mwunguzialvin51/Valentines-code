const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const celebration = document.getElementById("celebration");
const flowers = document.getElementById("flowers");

/* NO BUTTON RUNS AWAY */
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 50);
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});

/* CREATE FLOATING FLOWERS */
const flowerEmojis = ["🌸","🌺","🌼","🌷","💐","🌹"];

setInterval(() => {
  const flower = document.createElement("span");
  flower.textContent = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];
  flower.style.left = Math.random() * 100 + "vw";
  flower.style.animationDuration = Math.random() * 5 + 5 + "s";
  flowers.appendChild(flower);

  setTimeout(() => flower.remove(), 10000);
}, 400);

/* FIREWORKS */
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function firework() {
  for (let i = 0; i < 100; i++) {
    ctx.fillStyle = `hsl(${Math.random()*360},100%,60%)`;
    ctx.beginPath();
    ctx.arc(
      Math.random() * canvas.width,
      Math.random() * canvas.height,
      2,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }
}

/* YES BUTTON MAGIC */
yesBtn.addEventListener("click", () => {
  celebration.style.display = "flex";
  setInterval(firework, 500);
});
