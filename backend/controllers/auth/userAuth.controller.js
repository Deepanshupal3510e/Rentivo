import { success } from "zod"
import { registerUser, sendRegistrationOtp, verifyOtp } from "../../services/auth/userAuth.service.js"



export const handleRegisterUser = async (req, res, next) => {
    try {
        const { email, name, otp, password } = req.validatedData

        const otpVerify = await verifyOtp({ email, otp })

        if (otpVerify?.error) {
            return res.status(400).json({
                message: otpVerify?.message || "Unable to verify Otp",
                error: true,
                success: false
            })
        }

        const register = await registerUser({ name, email, password })

        if (register?.error) {
            return res.status(400).json({
                message: register?.message || "Unable to register",
                error: true,
                success: false
            })
        }

        return res.status(200).json({
            message: register?.message || "User registred",
            error: false,
            success: true
        })

    } catch (error) {
        next(error)
    }
}

export const handleSendEmailVerificationOtp = async (req, res, next) => {
    try {
        const { name, email } = req.validatedData

        const otpRes = await sendRegistrationOtp({ email, name })

        if (otpRes?.error) {
            return res.status(400).json({
                message: otpRes?.message || "Unable to send Otp",
                error: true,
                success: false
            })
        }

        return res.status(200).json({
            message: otpRes?.message || "Otp sended on email",
            error: false,
            success: true,
            expiresIn: otpRes?.expiresIn
        })

    } catch (error) {
        next(error)
    }
}