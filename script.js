const totalShotsElement = document.querySelector("#total-shots");
const goalsElement = document.querySelector("#goals");
const missesElement = document.querySelector("#misses");
const accuracyElement = document.querySelector("#accuracy");
const goalButton = document.querySelector("#goal-button");
const missButton = document.querySelector("#miss-button");
const undoButton = document.querySelector("#undo-button");
const resetButton = document.querySelector("#reset-button");

let shots = [];

function loadShots() {
  try {
    const savedShots = JSON.parse(localStorage.getItem("netball-shots"));
    shots = Array.isArray(savedShots) ? savedShots.filter((shot) => shot === "goal" || shot === "miss") : [];
  } catch {
    shots = [];
  }
}

function saveShots() {
  localStorage.setItem("netball-shots", JSON.stringify(shots));
}

function updateDisplay() {
  const goals = shots.filter((shot) => shot === "goal").length;
  const misses = shots.filter((shot) => shot === "miss").length;
  const total = goals + misses;
  const accuracy = total === 0 ? 0 : Math.round((goals / total) * 100);

  totalShotsElement.textContent = total;
  goalsElement.textContent = goals;
  missesElement.textContent = misses;
  accuracyElement.textContent = `${accuracy}%`;
  undoButton.disabled = shots.length === 0;
}

function recordShot(shot) {
  shots.push(shot);
  saveShots();
  updateDisplay();
}

goalButton.addEventListener("click", () => recordShot("goal"));
missButton.addEventListener("click", () => recordShot("miss"));

undoButton.addEventListener("click", () => {
  shots.pop();
  saveShots();
  updateDisplay();
});

resetButton.addEventListener("click", () => {
  if (shots.length > 0 && window.confirm("Reset all shots?")) {
    shots = [];
    saveShots();
    updateDisplay();
  }
});

loadShots();
updateDisplay();
