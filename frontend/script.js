const API_URL = 'http://localhost:3000/api/tasks';

// DOM Elements
const taskTitle = document.getElementById('taskTitle');
const studentName = document.getElementById('studentName');
const editId = document.getElementById('editId');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');

async function fetchTasks() {
    try {
        const res = await fetch(API_URL);
        const tasks = await res.json();
        const table = document.getElementById('taskTable');
        
        table.innerHTML = tasks.map(task => `
            <tr>
                <td>${task.title}</td>
                <td>${task.student}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-edit" onclick="prepareEdit('${task.id}', '${task.title}', '${task.student}')">Edit</button>
                        <button class="btn-delete" onclick="deleteTask('${task.id}')">Delete</button>
                    </div>
                </td>
            </tr>
        `).join('');
    } catch (err) {
        console.error("Error fetching tasks:", err);
    }
}

async function handleSubmit() {
    const title = taskTitle.value;
    const student = studentName.value;
    const id = editId.value;

    if (!title || !student) return alert("Please fill both fields");

    const taskData = { title, student };

    try {
        if (id) {
            // PUT request for existing tasks
            await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(taskData)
            });
        } else {
            // POST request for new tasks
            await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(taskData)
            });
        }
        resetForm();
        fetchTasks();
    } catch (err) {
        console.error("Operation failed:", err);
    }
}

function prepareEdit(id, title, student) {
    editId.value = id;
    taskTitle.value = title;
    studentName.value = student;
    submitBtn.innerText = "Update Task";
    submitBtn.style.backgroundColor = "#059669"; // Change color to green for update
    cancelBtn.style.display = "inline-block";
}

function resetForm() {
    editId.value = '';
    taskTitle.value = '';
    studentName.value = '';
    submitBtn.innerText = "Add Task";
    submitBtn.style.backgroundColor = "#4f46e5"; // Reset to original blue
    cancelBtn.style.display = "none";
}

async function deleteTask(id) {
    if (confirm("Are you sure you want to delete this task?")) {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        fetchTasks();
    }
}

fetchTasks();