const timerDisplay = document.getElementById("timer");
const progressBar = document.getElementById("progressBar");
const modeText = document.getElementById("mode");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

const workInput = document.getElementById("workTime");
const breakInput = document.getElementById("breakTime");

let timer;
let isRunning = false;
let isWorkSession = true;

let totalSeconds = workInput.value * 60;
let remainingSeconds = totalSeconds;

const audio = new Audio(
    "https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg"
);

function updateDisplay() {
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;

    timerDisplay.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    const progress =
        ((totalSeconds - remainingSeconds) / totalSeconds) * 100;

    progressBar.style.width = progress + "%";
}

function switchMode() {

    audio.play();

    if (isWorkSession) {

        document.body.style.backgroundColor = "#d4edda";

        totalSeconds = breakInput.value * 60;
        remainingSeconds = totalSeconds;

        modeText.textContent = "Режим: Перерыв";
        progressBar.style.backgroundColor = "orange";

    } else {

        document.body.style.backgroundColor = "#f8d7da";

        totalSeconds = workInput.value * 60;
        remainingSeconds = totalSeconds;

        modeText.textContent = "Режим: Работа";
        progressBar.style.backgroundColor = "green";
    }

    isWorkSession = !isWorkSession;
    updateDisplay();
}

function startTimer() {

    if (isRunning) return;

    isRunning = true;

    timer = setInterval(() => {

        remainingSeconds--;

        updateDisplay();

        if (remainingSeconds <= 0) {
            clearInterval(timer);
            isRunning = false;
            switchMode();
            startTimer();
        }

    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
    isRunning = false;
}

function resetTimer() {

    clearInterval(timer);
    isRunning = false;

    isWorkSession = true;

    totalSeconds = workInput.value * 60;
    remainingSeconds = totalSeconds;

    modeText.textContent = "Режим: Работа";

    progressBar.style.width = "0%";
    progressBar.style.backgroundColor = "green";

    document.body.style.backgroundColor = "#f4f4f4";

    updateDisplay();
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

updateDisplay();