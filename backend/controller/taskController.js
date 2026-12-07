import Task from "../model/Task.js";
import uploadToCloudinary from "../utils/uploadToCloudinary.js";
import createActivity from "../utils/createActivity.js";
import logger from "../utils/logger.js";

// Get all tasks
export const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find();

        logger.info({
            event: "REPORTS_FETCHED",
            userId: req.user.id
        });

        res.status(200).json(tasks);

    } catch (err) {
        logger.error({
            event: "FETCH_REPORTS_FAILED",
            error: err.message
        });

        res.status(500).json({ message: err.message });
    }
};

// Get one task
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

// Add task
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
            imageUrl,
            imagePublicId,
            createdBy: req.user.id
        });

        if (!task) {
            return res.status(400).json({
                message: "Failed to create task"
            });
        }

        // Create activity
        await createActivity(req, {
            action: "REPORT_CREATED",
            message: "A new incident report was submitted",
            targetId: task._id,
            targetType: "IncidentReport"
        });

        res.status(201).json({
            message: "Task created successfully",
            task
        });

    } catch (err) {
        logger.error({
            event: "REPORT_CREATION_FAILED",
            userId: req.user.id,
            error: err.message
        });

        res.status(500).json({ message: err.message });
    }
};

// Update task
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

        // Create activity
        await createActivity(req, {
            action: "REPORT_UPDATED",
            message: "An incident report was updated",
            targetId: task._id,
            targetType: "IncidentReport"
        });

        res.status(200).json(task);

    } catch (err) {
        logger.error({
            event: "REPORT_UPDATE_FAILED",
            userId: req.user.id,
            error: err.message
        });

        res.status(400).json({ message: err.message });
    }
};

// Delete task
export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        // Create activity
        await createActivity(req, {
            action: "REPORT_DELETED",
            message: "An incident report was deleted",
            targetId: task._id,
            targetType: "IncidentReport"
        });

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (err) {
        logger.error({
            event: "REPORT_DELETION_FAILED",
            userId: req.user.id,
            error: err.message
        });

        res.status(500).json({ message: err.message });
    }
};