// backend/controllers/taskController.js

// Mock database
let tasks = [{ id: 1, title: "Lab 01", student: "Alice" }];

// 1. GET all tasks
const getTasks = (req, res) => {
    res.json(tasks);
};

// 2. CREATE a task
const createTask = (req, res) => {
    const newTask = { id: Date.now(), ...req.body };
    tasks.push(newTask);
    res.status(201).json(newTask);
};

// 3. UPDATE a task
const updateTask = (req, res) => {
    const { id } = req.params;
    const index = tasks.findIndex(t => t.id == id);
    
    if (index !== -1) {
        tasks[index] = { ...tasks[index], ...req.body };
        res.json(tasks[index]);
    } else {
        res.status(404).json({ message: "Task not found" });
    }
};

// 4. DELETE a task
const deleteTask = (req, res) => {
    tasks = tasks.filter(t => t.id != req.params.id);
    res.json({ message: "Deleted" });
};

// Export all functions at the bottom
module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask
};