let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function addTask() {
  let input = document.getElementById("taskInput");
  if (!input.value) return;

  tasks.push({ text: input.value, done: false });
  input.value = "";
  save();
}

function toggleTask(i) {
  tasks[i].done = !tasks[i].done;
  save();
}

function deleteTask(i) {
  tasks.splice(i,1);
  save();
}

function filterTasks(type) {
  currentFilter = type;
  render();
}

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  render();
}

function render() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  let filtered = tasks.filter(t =>
    currentFilter === "all" ||
    (currentFilter === "completed" && t.done) ||
    (currentFilter === "pending" && !t.done)
  );

  filtered.forEach((task, i) => {
    let li = document.createElement("li");
    li.innerHTML = `
      <span class="${task.done ? 'completed' : ''}"
            onclick="toggleTask(${i})">${task.text}</span>
      <button onclick="deleteTask(${i})">🗑</button>
    `;
    list.appendChild(li);
  });

  document.getElementById("count").innerText =
    `Total Tasks: ${tasks.length}`;
}

render();
