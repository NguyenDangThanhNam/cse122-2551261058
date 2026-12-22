'use strict';

const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const formError = document.getElementById('form-error');
const taskList = document.getElementById('task-list');
const footerStatus = document.getElementById('footer-status');

let tasks = [
    { id: 1, title: 'Đọc chương HTML5 cơ bản', done: true },
    { id: 2, title: 'Làm bài tập CSS Grid', done: false },
    { id: 3, title: 'Quay video OBS nộp bài', done: false },
];
let nextId = 4;

function updateFooter() {
    if (!footerStatus) {
        return;
    }
    const remaining = tasks.filter((task) => !task.done).length;
    footerStatus.textContent = `Còn ${remaining} việc chưa hoàn thành`;
}

function createTaskItem(task) {
    const li = document.createElement('li');
    li.className = 'task-item';
    li.dataset.id = String(task.id);
    if (task.done) {
        li.classList.add('done');
    }

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'task-toggle';
    toggleBtn.setAttribute('role', 'checkbox');
    toggleBtn.setAttribute('aria-checked', String(task.done));

    const checkbox = document.createElement('span');
    checkbox.className = 'o-kiem';
    checkbox.setAttribute('aria-hidden', 'true');

    const title = document.createElement('span');
    title.className = 'ten-viec';
    title.textContent = task.title;

    toggleBtn.appendChild(checkbox);
    toggleBtn.appendChild(title);

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'nut-xoa';
    deleteBtn.textContent = 'Xoá';
    deleteBtn.setAttribute('aria-label', `Xoá việc ${task.title}`);

    li.appendChild(toggleBtn);
    li.appendChild(deleteBtn);

    return li;
}

function renderTasks() {
    if (!taskList) {
        return;
    }

    const fragment = document.createDocumentFragment();
    if (tasks.length === 0) {
        const emptyItem = document.createElement('li');
        emptyItem.className = 'empty-state';
        emptyItem.textContent = 'Chưa có công việc nào. Hãy thêm việc mới ở phía trên.';
        fragment.appendChild(emptyItem);
    } else {
        tasks.forEach((task) => {
            fragment.appendChild(createTaskItem(task));
        });
    }

    taskList.textContent = '';
    taskList.appendChild(fragment);
    updateFooter();
}
function setFormError(message) {
    if (formError) {
        formError.textContent = message;
    }
}

function addTask(rawTitle) {
    const title = rawTitle.trim();
    if (!title) {
        setFormError('Vui lòng nhập nội dung công việc trước khi thêm.');
        if (taskInput) {
            taskInput.focus();
        }
        return;
    }

    setFormError('');
    tasks.push({ id: nextId, title, done: false });
    nextId += 1;

    if (taskInput) {
        taskInput.value = '';
        taskInput.focus();
    }
    renderTasks();
}

function toggleTask(id) {
    tasks = tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task));
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id);
    renderTasks();
}

if (taskForm && taskInput) {
    taskForm.addEventListener('submit', (event) => {
        event.preventDefault();
        addTask(taskInput.value);
    });

    taskInput.addEventListener('input', () => {
        if (formError && formError.textContent) {
            setFormError('');
        }
    });
}

if (taskList) {
    taskList.addEventListener('click', (event) => {
        const item = event.target.closest('li[data-id]');
        if (!item) {
            return;
        }
        const id = Number(item.dataset.id);

        if (event.target.closest('.nut-xoa')) {
            deleteTask(id);
            return;
        }
        toggleTask(id);
    });
}

renderTasks();