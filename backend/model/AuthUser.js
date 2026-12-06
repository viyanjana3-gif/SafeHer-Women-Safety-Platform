import mongoose from "mongoose";

const authUserSchema = new mongoose.Schema({
    name: {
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
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["admin", "member"],
        default: "member"
    }
});

const AuthUser = mongoose.model("AuthUser", authUserSchema);

export default AuthUser;