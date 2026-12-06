import Task from "../model/Task.js";
import uploadToCloudinary from "../utils/uploadToCloudinary.js";

// get all tasks
export const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find();
        res.status(200).json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// get one task
export const getTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(task);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// add task
export const addTask = async (req, res) => {
    try {
        let imageUrl = "";
        let imagePublicId = "";

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            imageUrl = result.secure_url;
            imagePublicId = result.public_id;
        }

        const task = await Task.create({
            title: req.body.title,
            description: req.body.description,
            status: req.body.status,
            priority: req.body.priority,
            imageUrl: imageUrl,
            imagePublicId: imagePublicId,
            createdBy: req.user.id
        });

        if (!task) {
            return res.status(400).json({
                message: "Failed to create task"
            });
        } else {
            res.status(201).json({
                message: "Task created successfully",
                task
            });
        }

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// update task
export const updateTask = async (req, res) => {
    try {
        const existingTask = await Task.findById(req.params.id);

        if (!existingTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        // Check report ownership
        if (
            req.user.role !== "admin" &&
            existingTask.createdBy?.toString() !== req.user.id
        ) {
            return res.status(403).json({
                message: "You can only edit your own reports"
            });
        }

        const updateData = {
            ...req.body
        };

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            updateData.imageUrl = result.secure_url;
            updateData.imagePublicId = result.public_id;
        }

        // Prevent changing report ownership
        delete updateData.createdBy;

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        );

        res.status(200).json(task);

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// delete task
export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};