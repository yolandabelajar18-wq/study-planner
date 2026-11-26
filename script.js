const taskInput = document.getElementById('taskInput');
const categorySelect = document.getElementById('categorySelect');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskCounter = document.getElementById('taskCounter');
const emptyMessage = document.getElementById('emptyMessage');
const clearCompletedBtn = document.getElementById('clearCompletedBtn');
const filterBtns = document.querySelectorAll('.filter-btn');
const themeToggle = document.getElementById('themeToggle');

let tasks = JSON.parse(localStorage.getItem('studyFlowTasks')) || [];
let currentFilter = 'all';

if (localStorage.getItem('studyFlowTheme') === 'dark') {
    document.body.classList.add('dark');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('studyFlowTheme', isDark ? 'dark' : 'light');
});

function saveTasks() {
    localStorage.setItem('studyFlowTasks', JSON.stringify(tasks));
}

function updateStats() {
    const completedCount = tasks.filter(t => t.completed).length;
    taskCounter.textContent = `${completedCount} dari ${tasks.length} tugas selesai`;
}

function renderTasks() {
    taskList.innerHTML = '';

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === 'active') return !task.completed;
        if (currentFilter === 'completed') return task.completed;
        return true;
    });

    emptyMessage.style.display = filteredTasks.length === 0 ? 'block' : 'none';

    filteredTasks.forEach(task => {
        const realIndex = tasks.indexOf(task);

        const li = document.createElement('li');
        li.className = 'task-item' + (task.completed ? ' completed' : '');

        const contentDiv = document.createElement('div');
        contentDiv.className = 'task-content';
        contentDiv.title = 'Klik untuk menandai selesai';
        contentDiv.addEventListener('click', () => {
            tasks[realIndex].completed = !tasks[realIndex].completed;
            saveTasks();
            renderTasks();
        });

        const tagSpan = document.createElement('span');
        tagSpan.className = 'task-tag';
        tagSpan.textContent = task.category;

        const textSpan = document.createElement('span');
        textSpan.className = 'task-text';
        textSpan.textContent = task.text;

        contentDiv.appendChild(tagSpan);
        contentDiv.appendChild(textSpan);

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Hapus';
        deleteBtn.addEventListener('click', () => {
            tasks.splice(realIndex, 1);
            saveTasks();
            renderTasks();
        });

        li.appendChild(contentDiv);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });

    updateStats();
}

function addTask() {
    const text = taskInput.value.trim();
    if (text === '') {
        alert('Silakan tulis target belajar terlebih dahulu ya!');
        return;
    }

    tasks.push({
        text: text,
        category: categorySelect.value,
        completed: false
    });

    saveTasks();
    renderTasks();
    taskInput.value = '';
    taskInput.focus();
}

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        addTask();
    }
});

clearCompletedBtn.addEventListener('click', () => {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderTasks();
    });
});

renderTasks();