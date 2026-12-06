import express from "express";

import {
    getUsers,
    addUser,
    getUser,
    updateUser,
    deleteUser
} from "../controller/userController.js";

import validateSchema from "../middleware/validateSchema.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// Both admin and member can view contacts
router.get(
    "/",
    authMiddleware,
    roleMiddleware("admin", "member"),
    getUsers
);

router.get(
    "/:id",
    authMiddleware,
    roleMiddleware("admin", "member"),
    getUser
);

// Both can add contacts
router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin", "member"),
    validateSchema,
    addUser
);

// Both can edit, with ownership checked in controller
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("admin", "member"),
    validateSchema,
    updateUser
);

// Both can delete their own contacts; admin can delete all
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin", "member"),
    deleteUser
);

export default router;