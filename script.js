const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const priorityInput = document.getElementById("priorityInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filters button");

let tasks = [];
let currentFilter = "all";

addTaskBtn.addEventListener("click", addTask);

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".filters .active").classList.remove("active");
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        renderTasks();
    });
});

function addTask(){
    const text = taskInput.value.trim();
    if(text === "") return alert("Enter task");

    const task = {
        id: Date.now(),
        text,
        date: dateInput.value,
        priority: priorityInput.value,
        completed: false
    };

    tasks.push(task);
    taskInput.value="";
    dateInput.value="";
    renderTasks();
}

function renderTasks(){
    taskList.innerHTML="";

    let filtered = tasks;
    if(currentFilter === "pending") filtered = tasks.filter(t => !t.completed);
    if(currentFilter === "completed") filtered = tasks.filter(t => t.completed);

    filtered.forEach(task => {
        const li = document.createElement("li");
        li.className = `task ${task.completed ? "completed" : ""}`;

        li.innerHTML = `
            <div>
                <strong>${task.text}</strong>
                <small>${task.date || ""}</small>
                <span class="priority-${task.priority}"> (${task.priority})</span>
            </div>
            <div class="actions">
                <button class="done" onclick="toggleTask(${task.id})">✔</button>
                <button class="delete" onclick="deleteTask(${task.id})">✖</button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

function toggleTask(id){
    tasks = tasks.map(t => t.id === id ? {...t, completed: !t.completed} : t);
    renderTasks();
}

function deleteTask(id){
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
}
