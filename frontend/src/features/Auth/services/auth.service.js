import axios from "axios"
import api from "../../../config/api"
import Axios from "../../../config/Axios"

export const sendRegisterData = async ({ name, email, password }) => {
    try {

        if (!name?.trim()) throw Error("Name is required")
        if (!email?.trim()) throw Error("Email is required")


        const res = await axios.post(api.auth.sendRegisterOtp, { name, email, password })

        if (res.data.success) {
            let expiresIn = 0;
            if (res?.data?.message === "Otp already sended") {
                const end = new Date(res?.data?.resendIn)
                const start = new Date()

                const differenceInSeconds = (end - start) / 1000

                expiresIn = Math.round(differenceInSeconds)

            } else {
                expiresIn = res?.data?.expiresIn * 60
            }
            return { error: false, success: true, message: res?.data?.message, expiresIn }
        } else {
            return { error: true, success: false, message: res?.data?.message }
        }

    } catch (error) {
        return { error: true, success: false, errors: error?.response?.data?.errors || error?.response?.data?.message, message: error?.response?.data?.message || error?.message || "Unable to send otp" }
    }
}

export const register = async ({ name, email, password, otp }) => {
    try {
        if (!name.trim()) throw new error("name is required")
        if (!email.trim()) throw new error("email is required")
        if (!password.trim()) throw new error("password is required")
        if (!otp.trim()) throw new error("otp is required")

        const res = await axios.post(api.auth.register, { email, password, otp, name })

        if (res?.data?.success) {
            return { error: false, success: true, message: res?.data?.message || "User registered" }
        } else {
            return { error: true, success: false, message: res?.data?.message || "Unable to register" }
        }
    } catch (error) {
        return { error: true, success: false, errors: error?.response?.data?.errors, message: error?.response?.data?.message || error?.message || "Unable to register" }
    }
}

export const handleLogin = async ({ email, password, isRemember }) => {
    try {

        if (!email?.trim()) throw new Error("Email is required")
        if (!password?.trim()) throw new Error("Password is required")

        const res = await Axios.post(api.auth.login, { email, password, isRemember })

        if (res?.data?.success) {
            return { error: false, success: true, message: res?.data?.message, user: res?.data?.user }
        } else {
            return { error: true, success: false, message: res?.data?.message }
        }
    } catch (error) {
        return { error: true, success: false, message: error?.response?.data?.message || "Unable to login", errors: error?.response?.data?.errors || error?.response?.data?.message || "Unable to login" }
    }
}

export const handleGetUserDetails = async () => {
    try {
        const res = await Axios(api.auth.details)

        if (res?.data?.success) {
            return { error: false, success: true, message: "These are user details", user: res?.data?.user }
        } else {
            return { error: true, success: false, message: res?.data?.message || "Unalbe to find user" }
        }
    } catch (error) {
        return { error: true, success: false, message: error?.response?.data?.message || error?.message }
    }
}

export const handleGoogleAuth = async ({ credentials }) => {
    try {
        if (!credentials?.trim()) throw new Error("Credentials is required")

        const res = await Axios.post(api.auth.google, { credentials })
        if (res?.data?.success) {
            return { error: false, success: true, message: res?.data?.message || "Google auth done", user: res?.data?.user }
        } else {
            return { error: true, success: false, message: res?.data?.message || "Unable to perform google auth " }
        }
    } catch (error) {
        return { error: true, success: false, message: error?.response?.data?.message || error?.message }
    }
}

export const handleForgotPassword = async ({ email }) => {
    try {
        if (!email?.trim()) throw new Error("Email is required")

        const res = await axios.post(api.auth.forgotPassword, { email })

        if (res?.data?.success) {
            return { error: false, success: true, message: res?.data?.message, expireIn: res?.data?.expireTime }
        } else {
            return { error: true, success: false, message: res?.data?.message }
        }

    } catch (error) {
        return { error: true, success: false, errors: error?.response?.data?.errors, message: error?.response?.data?.message || error?.message || "Unable to Send Otp" }
    }
}


export const handleResetPassword = async ({ email, otp, password }) => {
    try {
        if (!email?.trim()) throw new Error("Email is required")
        if (!password?.trim()) throw new Error("password is required")

        const res = await axios.post(api.auth.resetPassword, { email, password, otp  : otp?.join("")})

        if (res?.data?.success) {
            return { error: false, success: true, message: res?.data?.message }
        } else {
            return { error: true, success: false, message: res?.data?.message }
        }

    } catch (error) {
        return { error: true, success: false, errors: error?.response?.data?.errors, message: error?.response?.data?.message || error?.message || "Unable to Reset password" }
    }
}