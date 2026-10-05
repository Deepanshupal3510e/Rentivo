import mongoose from "mongoose";

const adminSessionSchema = new mongoose.Schema(
    {
        person: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Person",
            required: true,
            index: true
        },

        loginAt: {
            type: Date,
            default: Date.now
        },

        lastActivityAt: {
            type: Date,
            default: Date.now()
        },

        logoutAt: {
            type: Date,
            default: null
        },

        ipAddress: {
            type: String,
            default: null
        },

        userAgent: {
            type: String,
            default: null
        },

        status: {
            type: String,
            enum: ["active", "logged_out", "expired"],
            default: "active"
        }
    },
    {
        timestamps: true
    }
);

export default mongoose.model("AdminSession", adminSessionSchema);