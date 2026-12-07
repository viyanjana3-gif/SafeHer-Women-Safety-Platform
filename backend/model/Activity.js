import mongoose from "mongoose";

const activitySchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "AuthUser",
        required: true
    },

    action: {
        type: String,
        required: true
    },

    message: {
        type: String,
        required: true
    },

    targetId: {
        type: mongoose.Schema.Types.ObjectId,
        default: null
    },

    targetType: {
        type: String,
        default: "IncidentReport"
    }

}, {
    timestamps: true
});

const Activity = mongoose.model("Activity", activitySchema);

export default Activity;