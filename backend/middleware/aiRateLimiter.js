import { rateLimit } from "express-rate-limit";

const aiRateLimiter = rateLimit({
    // Time limit: 1 minute
    windowMs: 1 * 60 * 1000,

    // Allow only 5 requests
    limit: 5,

    standardHeaders: true,
    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many requests from this IP, please try again later"
    }
});

export default aiRateLimiter;