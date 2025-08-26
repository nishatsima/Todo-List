// ------------------ TIMER ------------------
let totalTime = 60 * 60; // 1 hour
let breakTime = 10 * 60; // 10 minutes
let timer;
let isRunning = false;
let isBreak = false;

const timeDisplay = document.getElementById("timeDisplay");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const statusMsg = document.getElementById("statusMsg");

startBtn.addEventListener("click", () => {
  if (!isRunning) {
    startTimer();
    isRunning = true;
    statusMsg.textContent = isBreak
      ? "Status: Break time 🧘‍♂️"
      : "Status: Work session ⏳";
  }
});

pauseBtn.addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
  statusMsg.textContent = "Status: Paused ⏸";
});

resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
  isBreak = false;
  totalTime = 60 * 60;
  updateDisplay(totalTime);
  statusMsg.textContent = "Status: Reset 🔁";
});

function startTimer() {
  timer = setInterval(() => {
    if (totalTime > 0) {
      totalTime--;
      updateDisplay(totalTime);
    } else {
      clearInterval(timer);
      if (!isBreak) {
        alert("🎉 Time's up! Break time!");
        totalTime = breakTime;
        isBreak = true;
        startTimer();
        statusMsg.textContent = "Status: Break time 🧘‍♂️";
      } else {
        alert("✅ Break is over! Back to work!");
        isBreak = false;
        totalTime = 60 * 60;
        updateDisplay(totalTime);
        statusMsg.textContent = "Status: Ready to start";
      }
    }
  }, 1000);
}

function updateDisplay(seconds) {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  timeDisplay.textContent = `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}

function pad(num) {
  return num.toString().padStart(2, "0");
}

updateDisplay(totalTime);

// ------------------ TO-DO LIST ------------------
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("⚠️ Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.className =
    "list-group-item d-flex justify-content-between align-items-center";

  const span = document.createElement("span");
  span.textContent = taskText;
  span.className = "task-text";
  span.style.cursor = "pointer";
  span.onclick = () => {
    li.classList.toggle("completed");
  };

  const delBtn = document.createElement("button");
  delBtn.className = "btn btn-sm btn-danger";
  delBtn.innerHTML = "🗑";
  delBtn.onclick = () => {
    taskList.removeChild(li);
  };

  li.appendChild(span);
  li.appendChild(delBtn);
  taskList.appendChild(li);
  taskInput.value = "";
}
function setGoal() {
  const goalText = document.getElementById("mainGoalInput").value.trim();
  if (goalText !== "") {
    document.getElementById("displayGoal").textContent = `📌 Your goal: ${goalText}`;
    document.getElementById("mainGoalInput").value = "";
  }
}
function setGoal() {
  const goalText = document.getElementById("mainGoalInput").value.trim();
  if (goalText !== "") {
    document.getElementById("displayGoal").textContent = `📌 Your goal: ${goalText}`;
    document.getElementById("mainGoalInput").value = "";
  }
}
function setGoal() {
  const goalText = document.getElementById("mainGoalInput").value.trim();
  if (goalText !== "") {
    document.getElementById(
      "displayGoal"
    ).textContent = `📌 Your goal: ${goalText}`;
    document.getElementById("mainGoalInput").value = "";
  }
}
// 🧠 Exam Date (you can change the month/year if needed)
const examDay =11;
const now = new Date();
let examDate = new Date(now.getFullYear(), now.getMonth(), examDay, 6, 0, 0); // 11th @ 9:00 AM

// If exam date already passed this month, move to next month
if (now > examDate) {
  examDate = new Date(now.getFullYear(), now.getMonth() + 1, examDay, 6, 0, 0);
}

document.getElementById("examDateDisplay").textContent =
  examDate.toDateString();

// ⏳ Countdown Timer
function updateExamCountdown() {
  const currentTime = new Date().getTime();
  const timeLeft = examDate.getTime() - currentTime;

  if (timeLeft <= 0) {
    document.getElementById("countdownTimer").textContent = "🎉 It's Exam Day!";
    return;
  }

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  document.getElementById("countdownTimer").textContent =
    `⏳ Time Left: ${days}d ${hours}h ${minutes}m ${seconds}s`;
}

// Start countdown
setInterval(updateExamCountdown, 1000);
updateExamCountdown();
// Custom topics (you can edit these)
const studyTasks = [
  "Digital to Analog",
  "Analog  to Digital ",
  
];

// Create table rows for each task
function createStudyTracker() {
  const tableBody = document.getElementById("studyTableBody");
  tableBody.innerHTML = "";

  studyTasks.forEach((topic, index) => {
    const row = document.createElement("tr");

    const dayCell = document.createElement("td");
    dayCell.textContent = `Day ${index + 1}`;

    const topicCell = document.createElement("td");
    topicCell.textContent = topic;

    const statusCell = document.createElement("td");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "form-check-input";
    statusCell.appendChild(checkbox);

    row.appendChild(dayCell);
    row.appendChild(topicCell);
    row.appendChild(statusCell);

    tableBody.appendChild(row);
  });
}

createStudyTracker();
