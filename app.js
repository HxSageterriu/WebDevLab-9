const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save + Render
const saveAndRender = () => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
};

// Render UI
const renderTasks = () => {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    if (task.completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.textContent = task.text;
    span.style.cursor = "pointer";
    span.addEventListener("click", () => toggleTask(index));

    const actions = document.createElement("div");
    actions.classList.add("actions");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit");
    editBtn.addEventListener("click", () => editTask(index));

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.classList.add("delete");
    delBtn.addEventListener("click", () => deleteTask(index));

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);
    li.appendChild(span);
    li.appendChild(actions);

    taskList.appendChild(li);
  });
};

// Add Task
const addTask = () => {
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ text, completed: false });
  taskInput.value = "";
  saveAndRender();
};

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", e => {
  if (e.key === "Enter") addTask();
});

// Toggle Complete
const toggleTask = index => {
  tasks[index].completed = !tasks[index].completed;
  saveAndRender();
};

// Edit Task
const editTask = index => {
  const newText = prompt("Edit task:", tasks[index].text);
  if (newText && newText.trim()) {
    tasks[index].text = newText.trim();
    saveAndRender();
  }
};

// Delete Task
const deleteTask = index => {
  tasks.splice(index, 1);
  saveAndRender();
};

renderTasks();
