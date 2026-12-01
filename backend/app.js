import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import userRouter from "./route/userRouter.js";
import taskRouter from "./route/taskRouter.js";
import cors from "cors";

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
}));

// Read JSON data
app.use(express.json());

// Security headers
app.use(helmet());

// User API routes
app.use("/api/users", userRouter);

// Task API routes
app.use("/api/tasks", taskRouter);

// SafeHer API route
app.get("/api/safeher", (req, res) => {
    res.json({
        "Message": "SafeHer API is running"
    });
});

// Error handler
app.use(errorHandler);

export default app;