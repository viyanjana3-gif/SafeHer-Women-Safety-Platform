import express from "express";

import {
    getMessages,
    sendMessage
} from "../controller/chatController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// Get chat messages
router.get(
    "/",
    authMiddleware,
    roleMiddleware("admin", "member"),
    getMessages
);

// Send chat message
router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin", "member"),
    sendMessage
);

export default router;