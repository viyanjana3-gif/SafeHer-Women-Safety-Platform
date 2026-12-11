import { io } from "socket.io-client";

const BACKEND_URL =
    import.meta.env.VITE_API_URL?.replace(/\/api\/?$/, "") ||
    "http://localhost:5000";

// Create Socket.IO connection
const socket = io(BACKEND_URL, {
    withCredentials: true,
    autoConnect: false
});

// Connect to backend
export const connectSocket = () => {
    if (!socket.connected) {
        socket.connect();
    }
};

// Disconnect from backend
export const disconnectSocket = () => {
    if (socket.connected) {
        socket.disconnect();
    }
};

// Connection successful
socket.on("connect", () => {
    console.log("Connected to server:", socket.id);
});

// Connection error
socket.on("connect_error", (error) => {
    console.log("Connection error:", error.message);
});

export default socket;