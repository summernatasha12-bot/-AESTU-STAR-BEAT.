let currentGroup = "";
let currentScore = 0;
let currentCombo = 0;

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  const screen = document.getElementById(screenId);

  if (screen) {
    screen.classList.add("active");
  }

  window.scrollTo(0, 0);
}

function selectGroup(group) {
  currentGroup = group;

  document.getElementById("selectedGroup").textContent =
    group + " • SONGS";

  showScreen("songs");
}

function startGame(song) {
  document.getElementById("playingSong").textContent =
    song.toUpperCase();

  currentScore = 0;
  currentCombo = 0;

  updateGameUI();

  showScreen("game");
}

function hit(lane) {
  const judgements = [
    "PERFECT!",
    "GREAT!",
    "GOOD!"
  ];

  const random =
    judgements[Math.floor(Math.random() * judgements.length)];

  document.getElementById("judgement").textContent =
    random;

  if (random === "PERFECT!") {
    currentScore += 1000;
  } else if (random === "GREAT!") {
    currentScore += 700;
  } else {
    currentScore += 400;
  }

  currentCombo++;

  updateGameUI();

  setTimeout(() => {
    document.getElementById("judgement").textContent = "";
  }, 500);
}

function updateGameUI() {
  document.getElementById("score").textContent =
    String(currentScore).padStart(6, "0");

  document.getElementById("combo").textContent =
    currentCombo;
}
