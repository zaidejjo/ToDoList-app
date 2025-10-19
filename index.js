const taskInput = document.getElementById('taskInput');
const addTaskButton = document.getElementById('addTaskButton');
const taskList = document.getElementById('taskList');

const completed = document.getElementById('completed');
const unCompleted = document.getElementById('unCompleted');

let taskCount = 0;
let completedCount = 0;
let unCompletedCount = 0;

addTaskButton.addEventListener('click', handelTask);

function handelTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') {
        alert('Please enter a task');
        return;
    }
    taskCount++;
    taskInput.value = '';

    const liElement = document.createElement('li');
    liElement.classList.add('UlList');

    const span = document.createElement('span');
    span.textContent = taskText;
    span.classList.add('span');

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', deleteTask);

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', editTask);

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.addEventListener('change', toggleComplete);

    liElement.prepend(checkbox);
    liElement.append(span, deleteBtn, editBtn);
    taskList.appendChild(liElement);

    checkbox.classList.add('checkbox');
    deleteBtn.classList.add('deleteBtn');
    editBtn.classList.add('editBtn');

    unCompletedCount++;
    unCompleted.textContent = `UnCompleted: ${unCompletedCount}`;

    // للحفظ في الحافظة المحلية
    saveToLocalStorage();
}

function deleteTask() {
    const liElement = this.parentNode;
    const checkbox = liElement.querySelector("input[type='checkbox']");

    if (checkbox.checked) {
        completedCount--;
        completed.textContent = `Completed: ${completedCount}`;
    } else {
        unCompletedCount--;
        unCompleted.textContent = `UnCompleted: ${unCompletedCount}`;
    }
    liElement.remove();
    updateCounts();

    saveToLocalStorage();
}

function editTask() {
    const liElement = this.parentNode;
    const span = liElement.querySelector('span');
    openEditModal(span);
}

function toggleComplete() {
    const liElement = this.parentNode;
    const span = liElement.querySelector('span');

    if (this.checked) {
        span.classList.add('completed');
    } else {
        span.classList.remove('completed');
    }

    // إعادة حساب العدادات
    completedCount = 0;
    unCompletedCount = 0;
    document.querySelectorAll('#taskList li input[type="checkbox"]').forEach(cb => {
        if (cb.checked) completedCount++;
        else unCompletedCount++;
    });
    updateCounts();

    saveToLocalStorage();
}


function updateCounts() {
    completed.textContent = `Completed: ${completedCount}`;
    unCompleted.textContent = `UnCompleted: ${unCompletedCount}`;
}

function saveToLocalStorage() {
    const tasks = [];
    document.querySelectorAll('#taskList li').forEach((li) => {
        const span = li.querySelector('span');
        const checkbox = li.querySelector("input[type='checkbox']");
        tasks.push({
            text: span.textContent,
            completed: checkbox.checked,
        });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasksFromLocalStorage() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    taskList.innerHTML = ""; // تفريغ القائمة

    tasks.forEach(task => {
        createTaskElement(task.text, task.completed, true); // true = تحميل
    });

    // إعادة حساب العدادات بعد تحميل كل المهام
    completedCount = 0;
    unCompletedCount = 0;
    document.querySelectorAll('#taskList li input[type="checkbox"]').forEach(cb => {
        if (cb.checked) completedCount++;
        else unCompletedCount++;
    });

    updateCounts();
}

function createTaskElement(taskText, isCompleted = false, isLoading = false) {
    const liElement = document.createElement('li');
    liElement.classList.add('UlList');

    const span = document.createElement('span');
    span.textContent = taskText;

    if (isCompleted) {
        span.classList.add('completed'); // هنا نطبق الكلاس للمهام المكتملة
    }

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = isCompleted;
    checkbox.addEventListener('change', toggleComplete);
    checkbox.classList.add('checkbox');

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', deleteTask);
    deleteBtn.classList.add('deleteBtn');

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', editTask);
    editBtn.classList.add('editBtn');

    liElement.prepend(checkbox);
    liElement.append(span, deleteBtn, editBtn);
    taskList.appendChild(liElement);

    // لا نغير العدادات عند التحميل
    if (!isLoading) {
        if (isCompleted) completedCount++;
        else unCompletedCount++;
        updateCounts();
    }
}


window.addEventListener('DOMContentLoaded', () => {
    window.isLoadingTasks = true; // علامة تحميل
    taskList.innerHTML = '';
    loadTasksFromLocalStorage();
    window.isLoadingTasks = false; // إزالة العلامة بعد التحميل
});





const editModal = document.getElementById('editModal');
const editInput = document.getElementById('editInput');
const saveBtn = document.getElementById('saveBtn');
const cancelBtn = document.getElementById('cancelBtn');

function openEditModal(taskSpan) {
    const modal = document.getElementById('editModal');
    const input = document.getElementById('editInput');
    const saveBtn = document.getElementById('saveBtn');
    const cancelBtn = document.getElementById('cancelBtn');

    // ضع النص الحالي في الحقل
    input.value = taskSpan.textContent;

    // أظهر المودال
    modal.classList.add('show');
    modal.style.display = 'flex'; // تأكد من أنه مرئي

    // حفظ التعديل
    saveBtn.onclick = () => {
        taskSpan.textContent = input.value.trim();
        modal.classList.remove('show');
        modal.style.display = 'none';
        saveToLocalStorage(); // تحديث localStorage
    };

    // إلغاء التعديل
    cancelBtn.onclick = () => {
        modal.classList.remove('show');
        modal.style.display = 'none';
    };
}

