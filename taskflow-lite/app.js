

// import { saveTasks, loadTask } from './modules/storage.js';
// import { renderTaskList } from './modules/render.js';
// import { validateTaskInput } from './modules/validation.js';

// document.addEventListener('DOMContentLoaded', () => {
//   const taskForm = document.getElementById('task-form');
//   const taskInput = document.getElementById('task-input');
//   const taskList = document.getElementById('task-list');

//   let tasks = loadTask();

//   function createTask(text) {
//     return {
//       id: Date.now(),
//       text: text.trim(),
//       completed: false,
//       createdAt: new Date().toISOString()
//     };
//   }

//   /* Initial Render */
//   renderTaskList(taskList, tasks);

//   /* Create Task */
//   taskForm.addEventListener('submit', (e) => {
//     e.preventDefault();

//     if (!validateTaskInput(taskInput.value)) return;

//     tasks.push(createTask(taskInput.value));
//     saveTasks(tasks);
//     renderTaskList(taskList, tasks);
//     taskInput.value = '';
//   });

//   /* Event Delegation */
//   taskList.addEventListener('click', (e) => {
//     const taskItem = e.target.closest('.task');
//     if (!taskItem) return;

//     const taskId = Number(taskItem.dataset.id);
//     const taskIndex = tasks.findIndex(t => t.id === taskId);

//     if (e.target.classList.contains('delete-btn')) {
//       if (confirm('Delete this task?')) {
//         tasks.splice(taskIndex, 1);
//         saveTasks(tasks);
//         renderTaskList(taskList, tasks);
//       }
//     }

//     if (e.target.type === 'checkbox') {
//       tasks[taskIndex].completed = e.target.checked;
//       saveTasks(tasks);
//       taskItem.classList.toggle('completed', e.target.checked);
//     }
//   });
// });

import { saveTasks, loadTasks } from './modules/storage.js';
import { renderTaskList } from './modules/render.js';
import { validateTaskInput } from './modules/validation.js';

document.addEventListener('DOMContentLoaded', () => {
  const taskForm = document.getElementById('task-form');
  const taskInput = document.getElementById('task-input');
  const taskList = document.getElementById('task-list');

  console.log('taskForm:', taskForm);
  console.log('taskInput:', taskInput);
  console.log('taskList:', taskList);

  if (!taskForm || !taskInput || !taskList) {
    console.error('❌ One or more DOM elements not found. Check HTML IDs.');
    return;
  }

  let tasks = loadTasks();

  function createTask(text) {
    return {
      id: Date.now(),
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };
  }

  renderTaskList(taskList, tasks);

  taskForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!validateTaskInput(taskInput.value)) return;

    tasks.push(createTask(taskInput.value));
    saveTasks(tasks);
    renderTaskList(taskList, tasks);
    taskInput.value = '';
  });

  taskList.addEventListener('click', (e) => {
    const taskItem = e.target.closest('.task');
    if (!taskItem) return;

    const taskId = Number(taskItem.dataset.id);
    const taskIndex = tasks.findIndex(t => t.id === taskId);

    if (e.target.classList.contains('delete-btn')) {
      tasks.splice(taskIndex, 1);
      saveTasks(tasks);
      renderTaskList(taskList, tasks);
    }

    if (e.target.type === 'checkbox') {
      tasks[taskIndex].completed = e.target.checked;
      saveTasks(tasks);
      taskItem.classList.toggle('completed', e.target.checked);
    }
  });
});