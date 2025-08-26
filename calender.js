const calendarBody = document.getElementById("calendarBody");
const monthYear = document.getElementById("monthYear");
const prevMonthBtn = document.getElementById("prevMonth");
const nextMonthBtn = document.getElementById("nextMonth");
const taskSection = document.getElementById("taskSection");
const selectedDateSpan = document.getElementById("selectedDate");
const calendarTaskInput = document.getElementById("calendarTaskInput");
const calendarTaskList = document.getElementById("calendarTaskList");
const addCalendarTaskBtn = document.getElementById("addCalendarTaskBtn");

let currentDate = new Date();
let tasks = {}; // Stores tasks in-memory by date string like "2025-07-27"

function renderCalendar() {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  monthYear.textContent = currentDate.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  calendarBody.innerHTML = "";
  let date = 1;

  for (let i = 0; i < 6; i++) {
    const row = document.createElement("tr");

    for (let j = 0; j < 7; j++) {
      const cell = document.createElement("td");

      if (i === 0 && j < firstDay) {
        cell.textContent = "";
      } else if (date > daysInMonth) {
        cell.textContent = "";
      } else {
        const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(
          date
        ).padStart(2, "0")}`;
        cell.innerHTML = `<span class="date-cell" data-date="${dateStr}" style="cursor:pointer">${date}</span>`;
        if (tasks[dateStr] && tasks[dateStr].length > 0) {
          cell.innerHTML += `<div class="text-success small">🟢 ${tasks[dateStr].length}</div>`;
        }
        date++;
      }
      row.appendChild(cell);
    }
    calendarBody.appendChild(row);
  }
}

function showTasksForDate(dateStr) {
  selectedDateSpan.textContent = dateStr;
  calendarTaskList.innerHTML = "";

  const dateTasks = tasks[dateStr] || [];
  dateTasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between";
    li.textContent = task;

    const delBtn = document.createElement("button");
    delBtn.className = "btn btn-sm btn-danger";
    delBtn.textContent = "🗑";
    delBtn.onclick = () => {
      tasks[dateStr].splice(index, 1);
      showTasksForDate(dateStr);
      renderCalendar();
    };

    li.appendChild(delBtn);
    calendarTaskList.appendChild(li);
  });

  taskSection.style.display = "block";
}

addCalendarTaskBtn.addEventListener("click", () => {
  const taskText = calendarTaskInput.value.trim();
  const dateStr = selectedDateSpan.textContent;

  if (taskText) {
    if (!tasks[dateStr]) {
      tasks[dateStr] = [];
    }
    tasks[dateStr].push(taskText);
    calendarTaskInput.value = "";
    showTasksForDate(dateStr);
    renderCalendar();
  }
});

calendarBody.addEventListener("click", (e) => {
  if (e.target.classList.contains("date-cell")) {
    const dateStr = e.target.getAttribute("data-date");
    showTasksForDate(dateStr);
  }
});

prevMonthBtn.onclick = () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
};

nextMonthBtn.onclick = () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
};

renderCalendar();
const maxTasks = 11;
if (dateTasks.length >= maxTasks) {
  alert("⚠️ Limit reached! You can only add 11 tasks to a day.");
  return;
}

