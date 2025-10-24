// Shared across hub + dynasties
const music = new Audio("assets/music/theme.mp3");
music.loop = true;

// --- Apply Global Prefs ---
function applyGlobalPrefs() {
  const prefs = JSON.parse(localStorage.getItem("hubPrefs")) || {};

  // Theme
  document.body.style.background =
    prefs.theme === "cyberpunk" ? "linear-gradient(135deg,#ff00cc,#333399)" :
    prefs.theme === "temple" ? "linear-gradient(135deg,#ffcc70,#ff8177)" :
    prefs.theme === "space" ? "linear-gradient(135deg,#0f2027,#203a43,#2c5364)" :
    "linear-gradient(135deg,#56ab2f,#a8e063)";

  // Particles
  initParticles(prefs.particleType || "none");

  // Music
  music.volume = prefs.volume ?? 0.5;
  if (prefs.volume > 0 && music.paused) music.play();
}

// --- Particle system (same as before) ---
const particleCanvas = document.createElement("canvas");
document.body.appendChild(particleCanvas);
particleCanvas.style.position = "fixed";
particleCanvas.style.top = 0;
particleCanvas.style.left = 0;
particleCanvas.style.width = "100%";
particleCanvas.style.height = "100%";
particleCanvas.style.pointerEvents = "none";
const pctx = particleCanvas.getContext("2d");

let particles = [];
let particleType = "none";
let particleImg = null;

function initParticles(type) {
  particleType = type;
  particles = [];
  if (type === "none") return;

  let count = type === "eagle" ? 10 : 40;
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      dx: (Math.random() - 0.5) * 2,
      dy: type === "blossom" ? Math.random() * 2 + 0.5 : (Math.random() - 0.5) * 3,
      size: type === "eagle" ? 80 : 20,
    });
  }

  const imgMap = {
    blossom: "assets/images/blossom.png",
    spark: "assets/images/spark.png",
    eagle: "assets/images/eagle.png"
  };

  if (imgMap[type]) {
    particleImg = new Image();
    particleImg.src = imgMap[type];
  }
}

function animateParticles() {
  particleCanvas.width = window.innerWidth;
  particleCanvas.height = window.innerHeight;
  pctx.clearRect(0,0,particleCanvas.width,particleCanvas.height);

  if (particleType === "none" || !particleImg) {
    requestAnimationFrame(animateParticles);
    return;
  }

  particles.forEach(p => {
    p.x += p.dx;
    p.y += p.dy;

    if (p.y > window.innerHeight + 50) p.y = -50;
    if (p.x > window.innerWidth + 50) p.x = -50;
    if (p.x < -50) p.x = window.innerWidth + 50;

    pctx.drawImage(particleImg, p.x, p.y, p.size, p.size);
  });

  requestAnimationFrame(animateParticles);
}

animateParticles();
applyGlobalPrefs();

// --- Quick Settings Panel ---
const panel = document.createElement("div");
panel.className = "quick-panel";
panel.innerHTML = `
  <div class="qs-header" id="qs-drag-handle">
    <h3>⚙ Quick Settings</h3>
    <button id="qs-toggle">−</button>
  </div>
  <div id="qs-body">
    <label>Theme:
      <select id="qs-theme">
        <option value="green">Green</option>
        <option value="cyberpunk">Cyberpunk</option>
        <option value="temple">Temple</option>
        <option value="space">Space</option>
      </select>
    </label>
    <label>Particles:
      <select id="qs-particles">
        <option value="none">None</option>
        <option value="blossom">Blossom</option>
        <option value="spark">Sparks</option>
        <option value="eagle">Eagles</option>
      </select>
    </label>
    <label>Volume:
      <input type="range" id="qs-volume" min="0" max="1" step="0.1">
    </label>
  </div>
`;
document.body.appendChild(panel);

// --- Collapse/Expand logic ---
const qsBody = document.getElementById("qs-body");
const qsToggle = document.getElementById("qs-toggle");
let collapsed = false;

qsToggle.addEventListener("click", () => {
  collapsed = !collapsed;
  qsBody.style.display = collapsed ? "none" : "block";
  qsToggle.textContent = collapsed ? "+" : "−";
});

// --- Load prefs ---
const prefs = JSON.parse(localStorage.getItem("hubPrefs")) || {};
document.getElementById("qs-theme").value = prefs.theme || "green";
document.getElementById("qs-particles").value = prefs.particleType || "none";
document.getElementById("qs-volume").value = prefs.volume ?? 0.5;

// --- Update prefs on change ---
document.getElementById("qs-theme").addEventListener("change", e => {
  prefs.theme = e.target.value;
  localStorage.setItem("hubPrefs", JSON.stringify(prefs));
  applyGlobalPrefs();
});
document.getElementById("qs-particles").addEventListener("change", e => {
  prefs.particleType = e.target.value;
  localStorage.setItem("hubPrefs", JSON.stringify(prefs));
  applyGlobalPrefs();
});
document.getElementById("qs-volume").addEventListener("input", e => {
  prefs.volume = parseFloat(e.target.value);
  localStorage.setItem("hubPrefs", JSON.stringify(prefs));
  applyGlobalPrefs();
});

// --- Dragging Logic ---
let dragOffsetX = 0;
let dragOffsetY = 0;
let dragging = false;

const dragHandle = document.getElementById("qs-drag-handle");

dragHandle.style.cursor = "move";
dragHandle.addEventListener("mousedown", (e) => {
  dragging = true;
  dragOffsetX = e.clientX - panel.offsetLeft;
  dragOffsetY = e.clientY - panel.offsetTop;
});

window.addEventListener("mousemove", (e) => {
  if (!dragging) return;
  panel.style.left = `${e.clientX - dragOffsetX}px`;
  panel.style.top = `${e.clientY - dragOffsetY}px`;
  panel.style.right = "auto"; // release from right constraint
  panel.style.bottom = "auto"; // release from bottom constraint
});

window.addEventListener("mouseup", () => {
  dragging = false;
});
