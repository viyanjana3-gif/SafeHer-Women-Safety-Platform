import express from "express";

import {
    getTasks,
    addTask,
    getTask,
    updateTask,
    deleteTask
} from "../controller/taskController.js";

import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.get("/", getTasks);

router.post("/", upload.single("file"), validateSchema, addTask);

router.get("/:id", getTask);

router.put("/:id", upload.single("file"), validateSchema, updateTask);

router.delete("/:id", deleteTask);

export default router;