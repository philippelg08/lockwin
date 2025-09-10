let timerInterval;
let minutes = 1;
let seconds = 0;
let running = false;
let workSession = true; // true = work, false = break

const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const lockwin = document.getElementById("lockwin");
const speech = document.getElementById("speech");
const container = document.querySelector('.lockwin-container');
const progressFill = document.getElementById("progressFill");
const angryOverlay = document.getElementById("angryOverlay");
const sessionTracker = document.getElementById("sessionTracker");

let sessionCount = 0; // new variable

// ---------------- Display ----------------
function updateProgressBar() {
  const totalSeconds = workSession ? 25 * 60 : 5 * 60;
  const remaining = minutes * 60 + seconds;
  const percent = (remaining / totalSeconds) * 100;

  progressFill.style.width = percent + "%";

  // Color changes based on time left
  if (percent > 50) {
    progressFill.style.background = "#00cc66"; // green
  } else if (percent > 20) {
    progressFill.style.background = "#ffcc00"; // yellow
  } else {
    progressFill.style.background = "#ff3333"; // red
  }
}

function updateDisplay() {
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");

  updateProgressBar();

  // Urgent in last 10 seconds
  if (minutes === 0 && seconds <= 10) {
    minutesEl.parentElement.classList.add("urgent");
  } else {
    minutesEl.parentElement.classList.remove("urgent");
  }
}

// ---------------- Timer Controls ----------------
function startTimer() {
  if (!running) {
    running = true;

    // Clear angry state when starting
    lockwin.classList.remove("angry");
    angryOverlay.classList.remove("active");
    speech.classList.remove("angry");
    speech.textContent = workSession ? "Let's lock in! 🐧🔒" : "Break time! 😴";

    timerInterval = setInterval(() => {
      if (seconds === 0) {
        if (minutes === 0) {
          clearInterval(timerInterval);
          running = false;
          timerFinished();
          return;
        } else {
          minutes--;
          seconds = 59;
        }
      } else {
        seconds--;
      }
      updateDisplay();
    }, 1000);
  }
}

function pauseTimer() {
  clearInterval(timerInterval);
  running = false;

  // Trigger Angry Lockwin mode
  lockwin.classList.add("angry");
  angryOverlay.classList.add("active");
  speech.classList.add("angry");
  speech.textContent = "Why did you pause?! 😡";
}

function resetTimer() {
  clearInterval(timerInterval);
  running = false;
  if (workSession) {
    minutes = 25;
    speech.textContent = "Let's lock in! 🐧🔒";
  } else {
    minutes = 5;
    speech.textContent = "Break time! 😴";
  }
  seconds = 0;
  updateDisplay();
}

// ---------------- Timer Finished ----------------
function timerFinished() {
  if (workSession) {
    sessionCount++; // increment after work session
    sessionTracker.textContent = `Sessions: ${sessionCount}`;

    launchConfetti();
    lockwin.classList.add("celebrate");
    setTimeout(() => lockwin.classList.remove("celebrate"), 1000);
    speech.textContent = "Break time! 🛌";
    workSession = false;
    minutes = 5;
  } else {
    speech.textContent = "Back to work! 💪";
    workSession = true;
    minutes = 25;
  }
  seconds = 0;
  updateDisplay();
  startTimer();
}

// ---------------- Confetti ----------------
function launchConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const confettiCount = 120;
  const confetti = [];

  for (let i = 0; i < confettiCount; i++) {
    confetti.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * confettiCount,
      color: `hsl(${Math.random() * 360}, 100%, 50%)`,
      tilt: Math.random() * 10 - 10,
      tiltAngleIncremental: Math.random() * 0.07 + 0.05,
      tiltAngle: 0
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confetti.forEach(c => {
      ctx.beginPath();
      ctx.lineWidth = c.r;
      ctx.strokeStyle = c.color;
      ctx.moveTo(c.x + c.tilt + c.r / 2, c.y);
      ctx.lineTo(c.x + c.tilt, c.y + c.tilt + c.r / 2);
      ctx.stroke();
    });
    update();
  }

  function update() {
    confetti.forEach(c => {
      c.tiltAngle += c.tiltAngleIncremental;
      c.y += (Math.cos(c.d) + 3 + c.r / 2) / 2;
      c.x += Math.sin(0.5);
      c.tilt = Math.sin(c.tiltAngle - c.d / 3) * 15;
      if (c.y > canvas.height) {
        c.x = Math.random() * canvas.width;
        c.y = -20;
      }
    });
  }

  let animFrame;
  function loop() {
    draw();
    animFrame = requestAnimationFrame(loop);
  }

  loop();

  setTimeout(() => {
    cancelAnimationFrame(animFrame);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, 4000);
}

// ---------------- Event Listeners ----------------
startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);
updateDisplay();
