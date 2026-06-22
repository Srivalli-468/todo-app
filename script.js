alert("JS Loaded");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let currentFilter = "all";

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  let filteredTasks = tasks.filter(task => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  filteredTasks.forEach((task) => {
    const li = document.createElement("li");
    
    // Dataset logic dynamically matches IDs instead of short-list indexes
    li.dataset.id = task.id;

    if (task.completed) {
      li.classList.add("completed");
    }

    li.innerHTML = `
      <span>${task.text}</span>
      <div>
        <button class="complete-btn">✔</button>
        <button class="edit-btn">✏</button>
        <button class="delete-btn">❌</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();

  if (text === "") return;

  tasks.push({
    id: Date.now().toString(), // Unique ID assigning for safer operations
    text: text,
    completed: false
  });

  saveTasks();
  renderTasks();

  taskInput.value = "";
});

taskList.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;

  // Find actual object in master tasks array using unique ID
  const taskId = li.dataset.id;
  const taskIndex = tasks.findIndex(t => t.id === taskId);
  
  if (taskIndex === -1) return;

  if (e.target.classList.contains("delete-btn")) {
    tasks.splice(taskIndex, 1);
  }

  if (e.target.classList.contains("complete-btn")) {
    tasks[taskIndex].completed = !tasks[taskIndex].completed;
  }

  if (e.target.classList.contains("edit-btn")) {
    const newText = prompt("Edit Task", tasks[taskIndex].text);
    if (newText && newText.trim() !== "") {
      tasks[taskIndex].text = newText.trim();
    }
  }

  saveTasks();
  renderTasks();
});

// Setup filters using your exact standard selectors
document.querySelectorAll("[data-filter]").forEach(btn => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

// Handles basic click bindings fallback for text contents if data-attribute mismatch happens
const buttons = document.querySelectorAll('button');
buttons.forEach(btn => {
    const text = btn.textContent.trim().toLowerCase();
    if(['all', 'active', 'completed'].includes(text)) {
        btn.addEventListener('click', () => {
            currentFilter = text;
            renderTasks();
        });
    }
});

renderTasks();