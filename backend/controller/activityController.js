import Activity from "../model/Activity.js";
import logger from "../utils/logger.js";

// Get all workspace activities
export const getActivities = async (req, res) => {
    try {

        const activities = await Activity.find()
            .populate("user", "name email role")
            .sort({ createdAt: -1 })
            .limit(50);

        res.status(200).json({
            success: true,
            count: activities.length,
            activities
        });

    } catch (error) {

        logger.error({
            event: "FETCH_ACTIVITIES_FAILED",
            userId: req.user.id,
            error: error.message
        });

        res.status(500).json({
            success: false,
            message: "Failed to fetch activities"
        });
    }
};