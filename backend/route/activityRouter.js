import express from "express";

import { getActivities } from "../controller/activityController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// Admin and Member can view workspace activities
router.get(
    "/",
    authMiddleware,
    roleMiddleware("admin", "member"),
    getActivities
);

export default router;