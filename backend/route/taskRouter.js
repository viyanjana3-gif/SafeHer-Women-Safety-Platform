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
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// Both admin and member can view all reports
router.get(
    "/",
    authMiddleware,
    roleMiddleware("admin", "member"),
    getTasks
);

// Both admin and member can view a particular report
router.get(
    "/:id",
    authMiddleware,
    roleMiddleware("admin", "member"),
    getTask
);

// Both admin and member can submit reports
router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin", "member"),
    upload.single("file"),
    validateSchema,
    addTask
);

// Both can edit, but ownership is checked inside taskController
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("admin", "member"),
    upload.single("file"),
    validateSchema,
    updateTask
);

// Only admin can delete reports
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    deleteTask
);

export default router;