import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";

import errorHandler from "./middleware/errorHandler.js";

import userRouter from "./route/userRouter.js";
import taskRouter from "./route/taskRouter.js";
import authRouter from "./route/authRouter.js";
import aiRouter from "./route/aiRouter.js";
import activityRouter from "./route/activityRouter.js";
import chatRouter from "./route/chatRouter.js";

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use(helmet());

// Existing APIs
app.use("/api/users", userRouter);
app.use("/api/tasks", taskRouter);
app.use("/api/auth", authRouter);
app.use("/api/ai", aiRouter);

// New APIs
app.use("/api/activities", activityRouter);
app.use("/api/chat", chatRouter);

app.get("/api/safeher", (req, res) => {
    res.json({
        Message: "SafeHer API is running"
    });
});

app.use(errorHandler);

export default app;