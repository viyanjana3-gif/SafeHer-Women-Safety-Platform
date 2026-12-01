import express from "express";

import {
    getTasks,
    addTask,
    getTask,
    updateTask,
    deleteTask
} from "../controller/taskController.js";

import validateSchema from "../middleware/validateSchema.js";

const router = express.Router();

router.get("/", getTasks);
router.post("/", validateSchema, addTask);
router.get("/:id", getTask);
router.put("/:id", validateSchema, updateTask);
router.delete("/:id", deleteTask);

export default router;