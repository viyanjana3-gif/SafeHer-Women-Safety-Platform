
import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
    // Get token from cookie
    const token = req.cookies?.token;

    if (!token) {
        return res.status(401).json({
            message: "Please Login first"
        });
    }

    try {
        // Verify JWT Token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Store User Information
        req.user = decoded;

        next();

    } catch (error) {
        console.log("Token verification error:", error.message);

        return res.status(401).json({
            message: "Invalid Token"
        });
    }
};

export default authMiddleware;
