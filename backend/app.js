import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";

import errorHandler from "./middleware/errorHandler.js";

// Import existing routers
import userRouter from "./route/userRouter.js";
import taskRouter from "./route/taskRouter.js";
import authRouter from "./route/authRouter.js";
import aiRouter from "./route/aiRouter.js";
import activityRouter from "./route/activityRouter.js";
import chatRouter from "./route/chatRouter.js";
import sosRouter from "./route/sosRouter.js";

// Import Safety Map router
import safetyMapRouter from "./route/safetyMapRouter.js";

const app = express();

// Middleware
app.use(cors({
    origin: [
        "http://localhost:5173",
        "http://localhost:5174"
    ],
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
app.use("/api/safety-map", safetyMapRouter);

// SafeHer API status
app.get("/api/safeher", (req, res) => {
    res.json({
        Message: "SafeHer API is running"
    });
});

// Error handling middleware
app.use(errorHandler);
app.use("/api/sos", sosRouter);

export default app;