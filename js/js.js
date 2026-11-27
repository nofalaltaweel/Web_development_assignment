
const STORAGE_KEY = "student_tasks";


function getTasks() {

    const data = localStorage.getItem(STORAGE_KEY);

    if (data !== null) {
        return JSON.parse(data);
    } else {
        return [];
    }
}


function renderTasks() {

    const tasks = getTasks();

    const list = document.getElementById("taskList");

    list.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {

        const task = tasks[i];

        const li = document.createElement("li");

        li.innerHTML = `
            <span>${task}</span>
            <button class="danger" onclick="deleteTask(${i})">
                حذف
            </button>
        `;

        list.appendChild(li);
    }
}


function addTask() {

    const input = document.getElementById("taskInput");

    const text = input.value.trim();

    if (!text) return;

    const tasks = getTasks();

    tasks.push(text);

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(tasks)
    );

    input.value = "";

    renderTasks();
}


function deleteTask(index) {

    const tasks = getTasks();

    tasks.splice(index, 1);

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(tasks)
    );

    renderTasks();
}


function clearAllTasks() {

    localStorage.removeItem(STORAGE_KEY);

    renderTasks();
}


renderTasks();
