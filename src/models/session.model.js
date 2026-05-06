import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: [true, "User is required"],
        ref: "User"
    },
    refreshToken: {
        type: String,
        required: [true, "Refresh token is required"]
    },
    ip: {
        type: String,
        required: [true, "IP is required"]
    },
    userAgent: {  
        type: String,
        required: [true, "User agent is required"]
    },
    revoked: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true   
});

const sessionModel = mongoose.model("sessions",sessionSchema);

export default sessionModel;

