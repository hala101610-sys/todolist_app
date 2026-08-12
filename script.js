const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Array to store tasks
let tasks = [];

// Function to render tasks using Loops and DOM Manipulation
function renderTasks() {
    taskList.innerHTML = '';
    
    for (let i = 0; i < tasks.length; i++) {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${tasks[i]}</span>
            <button class="delete-btn" onclick="deleteTask(${i})">Delete</button>
        `;
        taskList.appendChild(li);
    }
}

// Helper function to add a task
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText !== '') {
        tasks.push(taskText);
        taskInput.value = '';
        renderTasks();
    }
}

// Delete task function
function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

// 1. Add task on button click
addBtn.addEventListener('click', addTask);

// 2. Add task on Enter key press
taskInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        addTask();
    }
});

// 3. Delete last task on Delete key press from keyboard
document.addEventListener('keydown', (event) => {
    if (event.key === 'Delete' && tasks.length > 0) {
        deleteTask(tasks.length - 1);
    }
});