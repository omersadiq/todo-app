const STORAGE_KEY = "mini_todo_tasks";

function getTasks() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function addTask() {
    const taskInput = document.getElementById("taskInput");
    const priority = document.getElementById("priority").value;

    const text = taskInput.value.trim();

    // Edge case handling
    if (text === "") {
        alert("Task cannot be empty");
        return;
    }

    const tasks = getTasks();

    tasks.push({
        id: Date.now(),
        text,
        priority,
        completed: false
    });

    saveTasks(tasks);

    taskInput.value = "";

    renderTasks();
}

function renderTasks() {
    const taskList = document.getElementById("taskList");
    const searchText = document.getElementById("searchInput").value.toLowerCase();

    const tasks = getTasks();

    const filteredTasks = tasks.filter(task =>
        task.text.toLowerCase().includes(searchText)
    );

    taskList.innerHTML = "";

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-item";

        li.innerHTML = `
            <div>
                <span class="priority ${task.priority.toLowerCase()}">
                    ${task.priority}
                </span>

                <span class="${task.completed ? "completed" : ""}">
                    ${task.text}
                </span>
            </div>

            <div class="actions">
                <button onclick="toggleTask(${task.id})">
                    ${task.completed ? "Undo" : "Done"}
                </button>

                <button onclick="editTask(${task.id})">
                    Edit
                </button>

                <button onclick="deleteTask(${task.id})">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

function toggleTask(id) {
    const tasks = getTasks();

    const updated = tasks.map(task => {
        if (task.id === id) {
            task.completed = !task.completed;
        }
        return task;
    });

    saveTasks(updated);
    renderTasks();
}

function deleteTask(id) {
    const tasks = getTasks();

    const updated = tasks.filter(task => task.id !== id);

    saveTasks(updated);
    renderTasks();
}

function editTask(id) {
    const tasks = getTasks();

    const task = tasks.find(t => t.id === id);

    const newText = prompt("Edit task:", task.text);

    // Edge case handling
    if (newText === null || newText.trim() === "") {
        return;
    }

    task.text = newText.trim();

    saveTasks(tasks);
    renderTasks();
}

renderTasks();