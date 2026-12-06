import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    contactName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    phone: {
        type: String,
        required: true,
        trim: true
    },
    relationship: {
        type: String,
        enum: ["Family", "Friend", "Guardian", "Other"],
        required: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "AuthUser"
    }
});

const User = mongoose.model("User", userSchema);

export default User;