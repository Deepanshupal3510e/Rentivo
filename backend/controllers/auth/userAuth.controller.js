import { success } from "zod"
import { googleAuth, login, registerUser, resetPassword, sendForgotPasswordOtp, sendRegistrationOtp, userDetails, verifyOtp } from "../../services/auth/userAuth.service.js"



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

        if (otpRes?.resendIn) {
            return res.status(200).json({
                message: "Otp already sended",
                resendIn: otpRes?.resendIn,
                error: false,
                success: true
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

export const handleUserLogin = async (req, res, next) => {
    try {
        const { email, password, isRemeber } = req.validatedData

        const loginRes = await login({ email, password })

        if (loginRes?.error) {
            return res.status(400).json({
                message: loginRes?.message || "Unalbe to login",
                error: true,
                success: false
            })
        }

        const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax"
        };

        if (isRemeber) {
            cookieOptions.maxAge = 7 * 24 * 60 * 60 * 1000;
        }

        res.cookie("userAuth", loginRes?.token, cookieOptions);

        return res.status(200).json({
            message: "Login succesfully",
            error: false,
            success: true,
            user: loginRes?.user
        })

    } catch (error) {
        next(error)
    }
}

export const handleLogOut = async (req, res, next) => {
    try {
        res.clearCookie("userAuth", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax"
        })

        return res.status(200).json({
            message: "Logout succesfull",
            error: false,
            success: true
        })
    } catch (error) {
        next(error)
    }
}

export const handleGetUserDetails = async (req, res, next) => {
    try {
        const { email, userId } = req.user

        if (!email) {
            return res.status(400).json({
                message: "Email is required",
                error: true,
                success: false
            })
        }


        if (!userId) {
            return res.status(400).json({
                message: "UserId is required",
                error: true,
                success: false
            })
        }


        const result = await userDetails({ email, userId })

        if (result?.error) {
            return res.status(400).json({
                message: result?.error || "Unalbe to get user details",
                error: true,
                success: false
            })
        }

        return res.status(200).json({
            message: result?.message || "These are user details",
            error: false,
            success: true,
            user: result?.user
        })

    } catch (error) {
        next(error)
    }
}

export const handleGoogleAuth = async (req, res, next) => {
    try {
        const { credentials } = req.body

        if (!credentials?.trim()) {
            return res.status(400).json({
                message: "Credentials is required",
                error: true,
                success: false
            })
        }

        const authResult = await googleAuth({ credentials })


        if (authResult?.error) {
            return res.status(400).json({
                message: authResult?.message || "Unalbe to login",
                error: true,
                success: false
            })
        }

        const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax"
        };



        res.cookie("userAuth", authResult?.token, cookieOptions);

        return res.status(200).json({
            message: "Login succesfully",
            error: false,
            success: true,
            user: authResult?.user
        })

    } catch (error) {
        next(error)
    }
}

export const handleSendForgotPasswordOtp = async (req, res, next) => {
    try {
        const { email } = req.validatedData

        const otpRes = await sendForgotPasswordOtp({ email })

        if (otpRes?.error) {
            return res.status(400).json({
                message: otpRes?.error || "Unable to send otp",
                error: true,
                success: false
            })
        }

        return res.status(200).json({
            message: otpRes?.message || "Otp sended succesfully",
            error: false,
            success: true,
            expireTime: otpRes?.expireTime
        })

    } catch (error) {
        next(error)
    }
}


export const handleResetPasswrod = async (req, res, next) => {
    try {

        const {otp , email , password} = req.validatedData

        const otpVerify = await verifyOtp({ email, otp })

        if (otpVerify?.error) {
            return res.status(400).json({
                message: otpVerify?.message || "Unable to verify Otp",
                error: true,
                success: false
            })
        }

        const resetRes  = await resetPassword({email , password})


        if(resetRes?.error){
            return res.status(400).json({
                message : resetRes?.error || "Unable to reset password",
                error : true,
                success : false
            })
        }

        return res.status(200).json({
            message : resetRes?.message || "password reset succesfully",
            error : false,
            success  : true
        })

    } catch (error) {
        next(error)
    }
}