import Task from "../model/Task.js";

// get all tasks
export const getTasks = async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
}

// get one task
export const getTask = async (req, res) => {
    const task = await Task.findById(req.params.id);

    if (!task) {
        res.status(404).json({ "message": "Task not found" });
    } else {
        res.status(200).json(task);
    }
}

// add task
export const addTask = async (req, res) => {
    const task = await Task.insertOne(req.body);
    res.status(201).json(task);
}

// update task
export const updateTask = async (req, res) => {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body);

    if (!task) {
        return res.status(404).json({ "message": "Task not found" });
    }

    res.status(201).json(task);
}

// delete task
export const deleteTask = async (req, res) => {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
        return res.status(404).json({ "message": "Task not found" });
    }

    res.status(200).json({ "message": "Task deleted successfully" });
}