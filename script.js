let time = 25 * 60;
let timer = null;
let running = false;

const display = document.getElementById("timer");
const sound = document.getElementById("beep");

function updateDisplay() {
  let min = Math.floor(time / 60);
  let sec = time % 60;
  display.innerText = `${min}:${sec < 10 ? "0" : ""}${sec}`;
}

function startTimer() {
  if (running) return;
  running = true;

  timer = setInterval(() => {
    time--;
    updateDisplay();

    if (time <= 0) {
      clearInterval(timer);
      sound.play();
      alert("Time's up ✨");
      running = false;
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timer);
  running = false;
}

function resetTimer() {
  clearInterval(timer);
  time = 25 * 60;
  updateDisplay();
  running = false;
}

function setMode(minutes) {
  clearInterval(timer);
  time = minutes * 60;
  updateDisplay();
  running = false;
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
}

updateDisplay();
