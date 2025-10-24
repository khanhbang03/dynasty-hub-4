// Particle system canvas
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
