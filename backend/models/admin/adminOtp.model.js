import mongoose, { mongo } from "mongoose";
import { string } from "zod";



const adminOtpSchema = mongoose.Schema({
    email: {
        type: string,
        required: true,
        unique: true,
        index: true
    },
    otp: {
        type: Number,
        required: true
    },
    expiresAt: {
        type: Date,
        required: true,
        index: {
            expires: 0
        }
    },
    attempt: {
        type: Number,
        default: 0
    }
})


export const adminOtpModel = mongoose.model("adminOtp", adminOtpSchema)

