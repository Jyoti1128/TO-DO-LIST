const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

// Load saved tasks
document.addEventListener("DOMContentLoaded", loadTasks);

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
});

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    createTaskElement(taskText);
    saveTask(taskText);

    taskInput.value = "";
}

function createTaskElement(text, completed = false) {
    const li = document.createElement("li");
    li.className = "task";
    if (completed) li.classList.add("completed");

    li.innerHTML = `
        <span>${text}</span>
        <div>
            <button class="delete">Delete</button>
        </div>
    `;

    // Toggle complete on click
    li.addEventListener("click", function (e) {
        if (e.target.tagName !== "BUTTON") {
            li.classList.toggle("completed");
            updateLocalStorage();
        }
    });

    // Delete task
    li.querySelector(".delete").addEventListener("click", function () {
        li.remove();
        updateLocalStorage();
    });

    taskList.appendChild(li);
}

// Save a task to localStorage
function saveTask(taskText) {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push({ text: taskText, completed: false });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => {
        createTaskElement(task.text, task.completed);
    });
}

// Update localStorage when tasks change
function updateLocalStorage() {
    const tasks = [];
    document.querySelectorAll(".task").forEach(task => {
        tasks.push({
            text: task.querySelector("span").textContent,
            completed: task.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
