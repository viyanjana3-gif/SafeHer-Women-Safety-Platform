import jwt from "jsonwebtoken";

const socketAuth = (socket, next) => {
    try {
        // Get cookies from connection request
        const cookieHeader = socket.handshake.headers.cookie;

        if (!cookieHeader) {
            return next(new Error("Authentication Required"));
        }

        // Find token cookie
        const token = cookieHeader
            .split(";")
            .find((item) => item.trim().startsWith("token="))
            ?.split("=")[1];

        // Check token
        if (!token) {
            return next(new Error("Authentication Required"));
        }

        // Verify JWT token
        const decoded = jwt.verify(
            decodeURIComponent(token),
            process.env.JWT_SECRET
        );

        // Store authenticated user information
        socket.user = decoded;

        next();

    } catch (error) {
        next(new Error("Invalid or expired token"));
    }
};

export default socketAuth;