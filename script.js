let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = 'all';

document.getElementById("task-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("task-name").value;
  const date = document.getElementById("task-date").value;
  const priority = document.getElementById("task-priority").value;

  const newTask = {
    id: Date.now(),
    name,
    date,
    priority,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  this.reset();
});

function renderTasks() {
  const list = document.getElementById("task-list");
  list.innerHTML = "";

  const filteredTasks = tasks.filter(task => {
    if (currentFilter === 'all') return true;
    if (currentFilter === 'completed') return task.completed;
    if (currentFilter === 'pending') return !task.completed;
  });

  filteredTasks.forEach(task => {
    const li = document.createElement("li");
    li.className = "task-item" + (task.completed ? " completed" : "");

    li.innerHTML = `
      <strong>${task.name}</strong><br/>
      Due: ${task.date || "N/A"} | Priority: ${task.priority}
      <div class="task-actions">
        <button class="complete-btn" onclick="toggleComplete(${task.id})">
          ${task.completed ? "Undo" : "Complete"}
        </button>
        <button class="edit-btn" onclick="editTask(${task.id})">Edit</button>
        <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
      </div>
    `;

    list.appendChild(li);
  });
}

function toggleComplete(id) {
  const task = tasks.find(t => t.id === id);
  task.completed = !task.completed;
  saveTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
}

function editTask(id) {
  const task = tasks.find(t => t.id === id);
  const newName = prompt("Edit Task Name:", task.name);
  if (newName !== null && newName.trim() !== "") {
    task.name = newName.trim();
    saveTasks();
  }
}

function setFilter(filter) {
  currentFilter = filter;
  renderTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

renderTasks();
