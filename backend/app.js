import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import userRouter from "./route/userRouter.js";
import taskRouter from "./route/taskRouter.js";
import authRouter from "./route/authRouter.js";
import aiRouter from "./route/aiRouter.js";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(cors({
    origin: "http://localhost:5174",
    credentials: true
}));

// Read JSON data
app.use(express.json());

// Read cookies
app.use(cookieParser());

// Security headers
app.use(helmet());

// User API routes
app.use("/api/users", userRouter);

// Task API routes
app.use("/api/tasks", taskRouter);

// Authentication API routes
app.use("/api/auth", authRouter);

// AI API routes
app.use("/api/ai", aiRouter);

// SafeHer API route
app.get("/api/safeher", (req, res) => {
    res.json({
        "Message": "SafeHer API is running"
    });
});

// Error handler
app.use(errorHandler);

export default app;