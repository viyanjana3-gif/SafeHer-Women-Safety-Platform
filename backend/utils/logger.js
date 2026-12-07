import winston from "winston";
import fs from "node:fs";

// Create logs folder if it does not exist
fs.mkdirSync("logs", { recursive: true });

const logger = winston.createLogger({
    level: "info",

    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),

    transports: [
        new winston.transports.File({
            filename: "logs/error.log",
            level: "error"
        }),

        new winston.transports.File({
            filename: "logs/activity.log"
        })
    ]
});

export default logger;
