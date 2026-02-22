import { escapeHTML } from './validation.js';

export function renderTaskList(taskListElement, tasks) {
  taskListElement.innerHTML = '';

  if (tasks.length === 0) {
    taskListElement.innerHTML = `
      <li class="empty-state">
        <p>Task Not Available, Enter Your Task</p>
      </li>
    `;
    return;
  }

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = `task ${task.completed ? 'completed' : ''}`;
    li.dataset.id = task.id;

    li.innerHTML = `
      <label>
        <input type="checkbox" ${task.completed ? 'checked' : ''} />
        <span>${escapeHTML(task.text)}</span>
      </label>
      <button class="delete-btn" aria-label="Delete task">🗑️</button>
    `;

    taskListElement.appendChild(li);
  });
}