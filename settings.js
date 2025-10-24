const particleTypeSelect = document.getElementById("particleType");

function savePreferences() {
  const prefs = {
    theme: themeSelect.value,
    particleType: particleTypeSelect.value,
    volume: volumeSlider.value
  };
  localStorage.setItem("hubPrefs", JSON.stringify(prefs));
  applyPreferences(prefs);
}

function loadPreferences() {
  const prefs = JSON.parse(localStorage.getItem("hubPrefs")) || {};
  if (prefs.theme) themeSelect.value = prefs.theme;
  if (prefs.particleType) particleTypeSelect.value = prefs.particleType;
  if (prefs.volume) volumeSlider.value = prefs.volume;
  applyPreferences(prefs);
}

function applyPreferences(prefs) {
  document.body.style.background =
    prefs.theme === "cyberpunk" ? "linear-gradient(135deg,#ff00cc,#333399)" :
    prefs.theme === "temple" ? "linear-gradient(135deg,#ffcc70,#ff8177)" :
    prefs.theme === "space" ? "linear-gradient(135deg,#0f2027,#203a43,#2c5364)" :
    "linear-gradient(135deg,#56ab2f,#a8e063)";

  music.volume = prefs.volume || 0.5;

  initParticles(prefs.particleType || "none");
}

loadPreferences();
