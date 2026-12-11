import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

import {
    prepareSOSAlert,
    sendSOSAlert
} from "../controller/sosController.js";

const router = express.Router();

router.post(
    "/prepare",
    authMiddleware,
    roleMiddleware("admin", "member"),
    prepareSOSAlert
);

router.post(
    "/send",
    authMiddleware,
    roleMiddleware("admin", "member"),
    sendSOSAlert
);

export default router;