// Taskflow: task state, rendering, event delegation and LocalStorage persistence.
"use strict";

const STORAGE_KEY = "taskflow_tasks";

const form = document.getElementById("form");
const input = document.getElementById("task-input");
const list = document.getElementById("list");
const count = document.getElementById("remaining-label");
const totalCount = document.getElementById("total-count");
const allCount = document.getElementById("all-count");
const activeCount = document.getElementById("active-count");
const doneCount = document.getElementById("done-count");
const clearCompletedButton = document.getElementById("clear-completed");
const emptyState = document.getElementById("empty-state");
const emptyTitle = document.getElementById("empty-title");
const emptyCopy = document.getElementById("empty-copy");
const inputHint = document.getElementById("input-hint");
const progressPercent = document.getElementById("progress-percent");
const progressFill = document.getElementById("progress-fill");
const progressMessage = document.getElementById("progress-message");
const filterButtons = document.querySelectorAll(".filter-button");

let tasks = loadTasks();
let currentFilter = "all";

function loadTasks() {
  try {
    const storedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(storedTasks)) return [];
    // Validate stored data before using it.
    return storedTasks.filter((task) =>
      task &&
      (typeof task.id === "string" || typeof task.id === "number") &&
      typeof task.text === "string" &&
      typeof task.done === "boolean"
    );
  } catch (error) {
    // Invalid or unavailable stored JSON should never break the app.
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch (error) {
    showHint("Your browser could not save changes. Check storage settings.", true);
    return false;
  }
}

function showHint(message, isError = false) {
  inputHint.textContent = message;
  inputHint.classList.toggle("error", isError);
}

function getVisibleTasks() {
  if (currentFilter === "active") return tasks.filter((task) => !task.done);
  if (currentFilter === "done") return tasks.filter((task) => task.done);
  return tasks;
}

function createTaskElement(task) {
  const item = document.createElement("li");
  item.className = `task-item${task.done ? " done" : ""}`;
  item.dataset.id = String(task.id);

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-check";
  checkbox.checked = task.done;
  checkbox.setAttribute("aria-label", `Mark "${task.text}" as ${task.done ? "active" : "completed"}`);
  checkbox.dataset.action = "toggle";

  const text = document.createElement("span");
  text.className = "task-text";
  // textContent safely displays user-entered text without parsing HTML.
  text.textContent = task.text;

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "task-action";
  deleteButton.dataset.action = "delete";
  deleteButton.setAttribute("aria-label", `Delete "${task.text}"`);
  deleteButton.title = "Delete task";
  deleteButton.textContent = "×";

  actions.append(deleteButton);
  item.append(checkbox, text, actions);
  return item;
}

function render() {
  list.replaceChildren();

  const visibleTasks = getVisibleTasks();
  visibleTasks.forEach((task) => list.append(createTaskElement(task)));

  const completed = tasks.filter((task) => task.done).length;
  const remaining = tasks.length - completed;
  const total = tasks.length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  totalCount.textContent = String(total);
  allCount.textContent = String(total);
  activeCount.textContent = String(remaining);
  doneCount.textContent = String(completed);
  count.textContent = `${remaining} ${remaining === 1 ? "task" : "tasks"} left`;
  progressPercent.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;
  progressMessage.textContent = total === 0
    ? "Every completed task is a win."
    : percent === 100
      ? "Amazing work — everything is complete!"
      : `${completed} of ${total} tasks completed. Keep going!`;

  emptyState.classList.toggle("visible", visibleTasks.length === 0);
  if (visibleTasks.length === 0) {
    if (currentFilter === "active" && total > 0) {
      emptyTitle.textContent = "All caught up.";
      emptyCopy.textContent = "There are no active tasks right now.";
    } else if (currentFilter === "done" && completed === 0) {
      emptyTitle.textContent = "Nothing completed yet.";
      emptyCopy.textContent = "Completed tasks will appear here.";
    } else {
      emptyTitle.textContent = "A fresh start.";
      emptyCopy.textContent = "Add your first task above and make it happen.";
    }
  }

  clearCompletedButton.disabled = completed === 0;
  clearCompletedButton.style.opacity = completed === 0 ? "0.45" : "1";
  filterButtons.forEach((button) => {
    const selected = button.dataset.filter === currentFilter;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();

  if (!text) {
    showHint("Please enter a task before adding it.", true);
    input.focus();
    return;
  }

  tasks.push({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    text,
    done: false
  });

  input.value = "";
  currentFilter = "all";
  saveTasks();
  render();
  showHint("Task added. Keep the momentum going.");
  input.focus();
});

// One list-level listener handles checkbox changes and delete clicks.
list.addEventListener("click", (event) => {
  const actionElement = event.target.closest("[data-action]");
  if (!actionElement) return;

  const taskElement = actionElement.closest("li[data-id]");
  if (!taskElement) return;

  const taskId = taskElement.dataset.id;
  const task = tasks.find((item) => String(item.id) === taskId);
  if (!task) return;

  if (actionElement.dataset.action === "toggle") {
    task.done = actionElement.checked;
  } else if (actionElement.dataset.action === "delete") {
    tasks = tasks.filter((item) => String(item.id) !== taskId);
  } else {
    return;
  }

  saveTasks();
  render();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    render();
  });
});

clearCompletedButton.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.done);
  saveTasks();
  render();
  showHint("Completed tasks cleared.");
});

document.getElementById("year").textContent = String(new Date().getFullYear());
document.getElementById("today-label").textContent = new Intl.DateTimeFormat("en", {
  weekday: "long",
  month: "long",
  day: "numeric"
}).format(new Date()).toUpperCase();

render();
