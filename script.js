const form = document.getElementById('form');
const input = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const filterButtons = document.querySelectorAll('.filters button');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// Add Task
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const task = {
    id: Date.now(),
    text: input.value,
    completed: false
  };

  tasks.push(task);
  input.value = '';

  saveTasks();
  renderTasks();
});

// Render Tasks
function renderTasks() {
  taskList.innerHTML = '';

  const filteredTasks = tasks.filter(task => {
    if (currentFilter === 'pending') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });

  filteredTasks.forEach(task => {
    const li = document.createElement('li');
    li.classList.toggle('completed', task.completed);

    li.innerHTML = `
      <span onclick="toggleTask(${task.id})">${task.text}</span>
      <div class="actions">
        <button onclick="toggleTask(${task.id})">✔</button>
        <button class="delete" onclick="deleteTask(${task.id})">X</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

// Toggle Task
function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );

  saveTasks();
  renderTasks();
}

// Delete Task
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);

  saveTasks();
  renderTasks();
}

// Save to localStorage
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Filter Tasks
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    currentFilter = btn.getAttribute('data-filter');
    renderTasks();
  });
});

// Init
renderTasks();