import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import userRouter from "./route/userRouter.js";
import taskRouter from "./route/taskRouter.js";

const app = express();

// read json data from request body
app.use(express.json());

// adding security header
app.use(helmet());

// simple API route
app.get("/api/safeher", (req, res) => {
    res.json({
        "Message": "SafeHer API Routes"
    });
});

// User API routes
app.use("/api/users", userRouter);

// Task API routes
app.use("/api/tasks", taskRouter);

// global error handler
app.use(errorHandler);

export default app;