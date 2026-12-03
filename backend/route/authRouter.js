import express from "express";

import {
    registerUser,
    loginUser,
    getProfile
} from "../controller/authController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Register User
router.post("/register", registerUser);

// User Login
router.post("/login", loginUser);

// Get User Profile
router.get("/profile", authMiddleware, getProfile);

export default router;
