import Activity from "../model/Activity.js";
import logger from "./logger.js";

const createActivity = async (req, activityData) => {

    try {

        // Save activity in MongoDB
        const activity = await Activity.create({
            user: req.user.id,
            action: activityData.action,
            message: activityData.message,
            targetId: activityData.targetId || null,
            targetType: activityData.targetType || "IncidentReport"
        });

        // Get Socket.IO instance
        const io = req.app.get("io");

        // Send activity to connected users
        if (io) {
            io.emit("newActivity", activity);
        }

        // Record activity using Winston
        logger.info({
            event: activityData.action,
            userId: req.user.id,
            message: activityData.message,
            targetId: activityData.targetId
        });

        return activity;

    } catch (error) {

        logger.error({
            event: "ACTIVITY_CREATION_FAILED",
            userId: req.user.id,
            error: error.message
        });

        throw error;
    }
};

export default createActivity;