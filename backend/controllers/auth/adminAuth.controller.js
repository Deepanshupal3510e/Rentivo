
import { success } from "zod"
import { adminDetails, loginAdmin, logOut, registerAdmin, resetPassword, sendPasswordResetOtp, validateOtp } from "../../services/auth/adminAuth.service.js"


export const handleRegisterAdmin = async (req, res, next) => {
    try {

        const { name, email, phone, role, createdBy } = req.validatedData


        const registerRes = await registerAdmin({ name, email, phone, role, createdBy })

        if (registerRes?.error) {
            return res.status(400).json({
                message: registerRes?.message || "Unable to register admin",
                error: true,
                success: false
            })
        }


        return res.status(201).json({
            message: registerRes?.message || "Admin registered succesfully",
            error: false,
            success: true,
            admin: registerRes?.admin
        })

    } catch (error) {
        next(error)
    }
}

export const handleAdminLogin = async (req, res, next) => {
    try {
        const { email, password } = req.validatedData


        const loginRes = await loginAdmin({ reqInfo: req.reqInfo, email, password })

        if (loginRes?.error) {
            return res.status(400).json({
                message: loginRes?.message || "Unable to login",
                error: true,
                success: false
            })
        }

        const now = new Date();

        const endOfDay = new Date(now);
        endOfDay.setHours(23, 59, 59, 999);

        const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            expires: endOfDay
        };

        res.cookie("adminAuth", loginRes?.token, cookieOptions);

        return res.status(200).json({
            message: loginRes?.message || "Login done",
            error: false,
            success: true,
            admin: loginRes?.admin
        })
    } catch (error) {
        next(error)
    }
}

export const handleGetAdminDetails = async (req, res, next) => {
    try {
        const { adminId } = req.admin

        const detailRes = await adminDetails({ adminId })


        if (detailRes?.error) {
            return res.status(400).json({
                message: detailRes?.message || "Unable to get details",
                error: true,
                success: false
            })
        }

        return res.status(200).json({
            message: detailRes?.message || "These are admin details",
            error: false,
            success: true,
            admin: detailRes?.admin
        })
    } catch (error) {
        next(error)
    }
}

export const handleLogout = async (req, res, next) => {
    try {
        const { adminId = "" } = req?.admin

        if (!adminId) {
            return res.status(400).json({
                message: "Unable to logout",
                error: true,
                success: false
            })
        }

        const logOutRes = await logOut({ adminId })

        if (logOutRes?.error) {
            return res?.status(400).json({
                message: logOutRes?.message || "Unable to logOut",
                error: true,
                success: false
            })
        }

        res.clearCookie("adminAuth", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax"
        })

        return res.status(200).json({
            message: "Logout done",
            error: false,
            success: true
        })

    } catch (error) {
        next(error)
    }
}

export const handlePasswordOtpSend = async (req, res, next) => {
    try {

        const { email } = req.validatedData


        const otpServiceRes = await sendPasswordResetOtp({ email })

        if (otpServiceRes?.error) {
            return res.status(400).json({
                message: otpServiceRes?.message || "Unable to send otp",
                error: true,
                success: false
            })
        }

        return res.status(200).json({
            message: otpServiceRes?.message || "Otp sended successfully",
            error: false,
            success: true
        })

    } catch (error) {
        next(error)
    }
}

export const handleResetPassword = async (req, res, next) => {
    try {
        const { email, otp, password } = req.validatedData

        const otpRes = await validateOtp({ email, otp })

        if (otpRes?.error) {
            return res.status(400).json({
                message: otpRes?.message || "Unalbe to verify Otp",
                error: true,
                success: false
            })
        }

        const resetPasswordRes = await resetPassword({ email, password })

        if (resetPasswordRes?.error) {
            return res.status(400).json({
                message: resetPasswordRes?.message || "Unable to reset password",
                error: true,
                success: false
            })
        }

        return res.status(200).json({
            message: resetPasswordRes?.message || "Password changed succesfully",
            error: false,
            success: true
        })

    } catch (error) {
        next(error)
    }
}