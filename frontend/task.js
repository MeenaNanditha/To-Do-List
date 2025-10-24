// Local storage keys
const TOKEN_KEY = "tf_token";
const LS_TASKS = "tf_tasks_v1";

// Redirect if not logged in
if (!localStorage.getItem(TOKEN_KEY)) {
  window.location.href = "login.html";
}

// Elements
const input = document.getElementById("task-input");
const form = document.getElementById("task-form");
const activeList = document.getElementById("active-list");
const completedList = document.getElementById("completed-list");
const completedCount = document.getElementById("completed-count");
const btnLogout = document.getElementById("btnLogout");

// Load tasks
let tasks = JSON.parse(localStorage.getItem(LS_TASKS) || "[]");

function save() {
  localStorage.setItem(LS_TASKS, JSON.stringify(tasks));
}

function render() {
  activeList.innerHTML = "";
  completedList.innerHTML = "";

  const active = tasks.filter((t) => !t.completed);
  const completed = tasks.filter((t) => t.completed);

  completedCount.textContent = `Completed: ${completed.length} / ${tasks.length}`;

  active.forEach((t) => activeList.appendChild(renderTask(t)));
  completed.forEach((t) => completedList.appendChild(renderTask(t)));
}

// Create task row
function renderTask(taskObj) {
  const li = document.createElement("li");
  li.className = "task";

  const left = document.createElement("div");
  left.style.display = "flex";
  left.style.gap = "8px";
  left.style.alignItems = "center";

  const cb = document.createElement("input");
  cb.type = "checkbox";
  cb.checked = taskObj.completed;
  cb.addEventListener("change", () => toggleComplete(taskObj.id));

  const txt = document.createElement("span");
  txt.textContent = taskObj.text;
  txt.style.cursor = "pointer";
  if (taskObj.completed) {
    txt.style.textDecoration = "line-through";
    txt.style.color = "gray";
  }

  left.appendChild(cb);
  left.appendChild(txt);

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.className = "small-btn";
  delBtn.addEventListener("click", () => deleteTask(taskObj.id));

  li.appendChild(left);
  li.appendChild(delBtn);
  return li;
}

// Add Task
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.unshift({ id: Date.now().toString(), text, completed: false });
  save();
  input.value = "";
  render();
});

// Toggle
function toggleComplete(id) {
  tasks = tasks.map((t) =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  save();
  render();
}

// Delete
function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  save();
  render();
}

// Logout
btnLogout.addEventListener("click", () => {
  localStorage.removeItem(TOKEN_KEY);
  window.location.href = "login.html";
});

// Initial load
render();
