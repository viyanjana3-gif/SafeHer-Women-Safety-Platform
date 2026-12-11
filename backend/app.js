import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";

import errorHandler from "./middleware/errorHandler.js";

// Import routers
import userRouter from "./route/userRouter.js";
import taskRouter from "./route/taskRouter.js";
import authRouter from "./route/authRouter.js";
import aiRouter from "./route/aiRouter.js";
import activityRouter from "./route/activityRouter.js";
import chatRouter from "./route/chatRouter.js";
import sosRouter from "./route/sosRouter.js";
import safetyMapRouter from "./route/safetyMapRouter.js";

const app = express();

// Allowed frontend URLs
const allowedOrigins = [
    process.env.FRONTEND_URL,
    "http://localhost:5173",
    "http://localhost:5174"
].filter(Boolean);

// Middleware
app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use(helmet());

// API Routes
app.use("/api/users", userRouter);
app.use("/api/tasks", taskRouter);
app.use("/api/auth", authRouter);
app.use("/api/ai", aiRouter);
app.use("/api/activities", activityRouter);
app.use("/api/chat", chatRouter);
app.use("/api/safety-map", safetyMapRouter);
app.use("/api/sos", sosRouter);

// SafeHer API status
app.get("/api/safeher", (req, res) => {
    res.json({
        Message: "SafeHer API is running"
    });
});

// Error handling middleware (keep this last)
app.use(errorHandler);

export default app;