let timer;
let isRunning = false;
let minutes = 25;
let seconds = 0;

const minutesDisplay = document.getElementById("minutes");
const secondsDisplay = document.getElementById("seconds");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");

function updateDisplay() {
  minutesDisplay.textContent = String(minutes).padStart(2, "0");
  secondsDisplay.textContent = String(seconds).padStart(2, "0");
}

function startTimer() {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() => {
      if (seconds === 0) {
        if (minutes === 0) {
          clearInterval(timer);
          isRunning = false;
          document.getElementById("speech").textContent = "Break time! 🎉";
          celebrate();
          return;
        }
        minutes--;
        seconds = 59;
      } else {
        seconds--;
      }

      if (minutes === 0 && seconds <= 10) {
        document.querySelector(".timer").classList.add("urgent");
      } else {
        document.querySelector(".timer").classList.remove("urgent");
      }

      updateDisplay();
    }, 1000);
  }
}

function pauseTimer() {
  clearInterval(timer);
  isRunning = false;
}

function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  minutes = 25;
  seconds = 0;
  updateDisplay();
  document.getElementById("speech").textContent = "Stay locked in! 💪";
  document.querySelector(".timer").classList.remove("urgent");
}

function celebrate() {
  const lockwin = document.querySelector(".lockwin");
  lockwin.classList.add("celebrate");
  setTimeout(() => lockwin.classList.remove("celebrate"), 1500);
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

// Initialize display
updateDisplay();

// Dragging functionality
const container = document.querySelector(".lockwin-container");
let isDragging = false;
let offsetX, offsetY;

container.addEventListener("mousedown", (e) => {
  isDragging = true;
  offsetX = e.clientX - container.offsetLeft;
  offsetY = e.clientY - container.offsetTop;
});

document.addEventListener("mouseup", () => {
  isDragging = false;
});

document.addEventListener("mousemove", (e) => {
  if (isDragging) {
    container.style.left = `${e.clientX - offsetX}px`;
    container.style.top = `${e.clientY - offsetY}px`;
    container.style.right = "auto";
    container.style.bottom = "auto";
    container.style.position = "fixed";
  }
});