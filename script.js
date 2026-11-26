let [seconds, minutes, hours] = [0, 0, 0];

let display = document.getElementById("display");

let startBtn = document.getElementById("startBtn");
let pauseBtn = document.getElementById("pauseBtn");
let resetBtn = document.getElementById("resetBtn");
let lapBtn = document.getElementById("lapBtn");

let laps = document.getElementById("laps");

let timer = null;
let lapCount = 0;

// Update stopwatch display
function updateDisplay() {
  let h = String(hours).padStart(2, "0");
  let m = String(minutes).padStart(2, "0");
  let s = String(seconds).padStart(2, "0");

  display.innerHTML = `${h}:${m}:${s}`;
}

// Stopwatch function
function stopwatch() {
  seconds++;

  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }

  if (minutes === 60) {
    minutes = 0;
    hours++;
  }

  updateDisplay();
}

// Start button
startBtn.addEventListener("click", function () {
  if (timer !== null) return;

  timer = setInterval(stopwatch, 1000);
});

// Pause button
pauseBtn.addEventListener("click", function () {
  clearInterval(timer);
  timer = null;
});

// Reset button
resetBtn.addEventListener("click", function () {
  clearInterval(timer);
  timer = null;

  [seconds, minutes, hours] = [0, 0, 0];

  updateDisplay();

  lapCount = 0;
  laps.innerHTML =
    '<li class="empty-message">Your laps will appear here ✨</li>';
});

// Lap button
lapBtn.addEventListener("click", function () {
  if (timer === null) return;

  lapCount++;

  let lapTime = display.innerText;

  if (lapCount === 1) {
    laps.innerHTML = "";
  }

  let li = document.createElement("li");

  li.innerHTML = `
        <span>♡ Lap ${lapCount}</span>
        <strong>${lapTime}</strong>
    `;

  laps.prepend(li);
});
