import dotenv from "dotenv";
dotenv.config();

import { createServer } from "node:http";
import { Server } from "socket.io";

import app from "./app.js";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js";
import logger from "./utils/logger.js";

const PORT = process.env.PORT || 5000;

// Create HTTP server
const server = createServer(app);

// Attach Socket.IO
const allowedOrigins = [
    process.env.FRONTEND_URL,
    "http://localhost:5173",
    "http://localhost:5174"
].filter(Boolean);

const io = new Server(server, {
    cors: {
        origin: allowedOrigins,
        credentials: true
    }
});

// Make Socket.IO available inside Express controllers
app.set("io", io);

// Authenticate socket connections
io.use(socketAuth);

// Handle connected users
io.on("connection", (socket) => {

    console.log("User connected:", socket.id);

    logger.info({
        event: "USER_CONNECTED",
        userId: socket.user.id,
        role: socket.user.role
    });

    socket.on("disconnect", () => {

        console.log("User disconnected:", socket.id);

        logger.info({
            event: "USER_DISCONNECTED",
            userId: socket.user.id
        });

    });

});

// Start server
async function startServer() {
    await connectDB();

    server.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

startServer();