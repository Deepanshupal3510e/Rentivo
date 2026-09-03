import OTP from "../../models/user/otp.model.js"
import USER from "../../models/user/user.model.js"
import { generateOtp } from "../../helpers/generateOtp.js"
import sendEmail from "../../config/mailSender/sendEmail.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import mongoose from "mongoose"
import authClient from "../../config/googleAuth/authClient.js"
import generateRandomPassword from "../../helpers/generatePassword.js"



export const registerUser = async ({ name, email, password }) => {
    try {

        if (!name) throw new Error("Name is required")
        if (!email) throw new Error("email is required")
        if (!password) throw new Error("password is required")

        const isEmailExist = await USER.findOne({ email })

        if (isEmailExist) throw new Error("Account already created with same Email")

        const salt = bcrypt.genSaltSync(10);
        const hash = bcrypt.hashSync(password.trim(), salt)

        const user = await USER.create({
            name: name.toLowerCase(),
            email,
            password: hash,
            isEmailVerified: true
        })

        if (!user) throw new Error("Unable to create user")


        sendEmail({
            email,
            template: "welcome",
            subject: `Welcome ${name || "User"} On Rantivo`,
            data: { name }
        })

        return { error: false, success: true, message: "User registered succesfully", user }


    } catch (error) {
        return { error: true, success: false, message: error?.message || "Failed to register" }
    }
}

export const verifyOtp = async ({ email, otp }) => {
    try {

        if (!email.trim()) throw new Error("Email is required")
        if (!otp) throw new Error("Otp is required")

        const searched = await OTP.findOne({ email })

        console.log(searched, "this is searched")

        if (!searched) throw new Error("OTP Expired")

        const now = new Date()

        if (searched.expiredAt < now) throw new Error("OTP expired")

            console.log(searched.otp , otp)

        if (searched.otp !== otp) throw new Error("Incorrect Otp")

        await OTP.findOneAndDelete({ email })

        return {
            error: false,
            success: true,
            message: "OTP verified",
        }

    } catch (error) {
        return { error: true, success: false, message: error?.message || "Unable to verify Otp" }
    }
}

export const sendRegistrationOtp = async ({ email, name }) => {
    try {

        if (!email.trim()) throw new Error("email is required")
        if (!name.trim()) throw new Error("Name is required")

        const isEmailExist = await USER.findOne({ email })

        if (isEmailExist) throw new Error("Account already created With same email")

        const isOtpExist = await OTP.findOne({ email })

        if (isOtpExist) {
            return {
                error: false,
                success: true,
                message: "OTP already sended",
                resendIn: isOtpExist?.expiredAt
            }
        }

        const otpResponse = generateOtp()

        if (otpResponse?.error) {
            throw new Error(otpResponse.message || "Unable to generate OTP")
        }

        const mailResponse = await sendEmail({
            email,
            template: "verifyUserEmail",
            subject: `Dear ${name || "User"} email verification otp`,
            data: { name: name, otp: otpResponse?.otp, expiresin: 5 },
        })

        if (mailResponse?.error) throw new Error(mailResponse?.message || "Unable to send verification Otp")

        await OTP.create({ email, otp: otpResponse?.otp, expiredAt: otpResponse.expiredAt })


        return { success: true, error: false, message: "Otp sended on email", expiresIn: 5 }

    } catch (error) {
        return { error: true, success: false, message: error?.message || "Unable to send Otp" }
    }
}

export const login = async ({ email, password }) => {
    try {

        if (!email.trim()) throw new Error("Email is required")
        if (!password.trim()) throw new Error("password is required")

        const isUser = await USER.findOne({ email }).select("password")

        if (!isUser) throw new Error("Invalid email or password")

        const isMatch = bcrypt.compareSync(password, isUser.password)

        if (!isMatch) throw new Error("Invalid email or password")

        const user = await USER.findOneAndUpdate({ email }, {
            $set: {
                "lastLogin.date": new Date()
            }
        })

        const token = jwt.sign({
            name: user.name,
            email,
            phone: user?.phone,
            userId: user._id
        }, process.env.JWT_SECRET)

        return { error: false, success: true, message: "Token generated", user, token }


    } catch (error) {
        return { error: true, success: false, message: error?.message || "Unable to login" }
    }
}

export const sendForgotPasswordOtp = async ({ email }) => {
    try {
        if (!email.trim()) throw new Error("Email is required")

        const isUserExist = await USER.findOne({ email }, { _id: 1, name: 1 })

        if (!isUserExist) throw new Error("Invalid email")

        const otpData = generateOtp(4, 2)

        if (otpData?.error) throw new Error(otpData?.message || "Unable to generate OTP")

        await OTP.create({
            email,
            otp: otpData?.otp,
            expiredAt: otpData?.expiredAt
        })

        const mailResponse = await sendEmail({
            email,
            template: "forgotPassword",
            subject: `Dear ${isUserExist.name || "USER"} your password reset OTP`,
            data: {
                name: isUserExist.name,
                otp: otpData.otp,
                expireMinutes: 2
            }
        });

        if (mailResponse?.error) throw new Error(mailResponse?.message || "Unalbe to send OTP")

        return { success: true, error: false, message: "OTP sended succesfully", expireTime: 2 }


    } catch (error) {
        return { error: true, success: false, message: error?.message || "Unable to send otp" }
    }
}

export const resetPassword = async ({ email, password }) => {
    try {
        if (!email.trim()) throw new Error("Email is required")
        if (!password.trim()) throw new Error("Password is required")

        const isUser = await USER.findOne({ email })

        if (!isUser) throw new Error("No user found")

        const salt = bcrypt.genSaltSync(10);
        const hash = bcrypt.hashSync(password.trim(), salt)

        const updated = await USER.findOneAndUpdate({ email }, {
            $set: {
                password: hash
            }
        }, { returnDocument: "after" })

        if (!updated) throw new Error("Unable to update password")

        sendEmail({
            email,
            template: "passwordResetSuccess",
            subject: `Dear ${updated?.name || "User"} password reset done. Rantivo`,
            data: { name: updated?.name }
        })

        return { error: false, success: true, message: "Password updated" }

    } catch (error) {
        return { error: true, success: false, message: error?.message || "Unalbe to reset password" }
    }
}

export const changeAvatar = async ({ email, profilePic }) => {
    try {

        if (!email?.trim()) throw new Error("Email is required")
        if (!profilePic?.trim()) throw new Error("Profile Pic is required")

        const isUser = await USER.findOneAndUpdate({ email }, {
            $set: {
                profilePic
            }
        })

        if (!isUser) throw new Error("No user Found")

        return { error: false, success: true, message: "Profile picture updated", oldPicture: isUser.profilePic, newPicture: profilePic }


    } catch (error) {
        return { error: true, success: false, messsage: error?.message || "Unable to change avatar" }
    }
}

export const userDetails = async ({ userId, email }) => {
    try {
        if (!userId.trim()) throw new Error("UserId is required")
        if (!mongoose.Types.ObjectId.isValid(userId)) throw new Error("Invalid userId")
        if (!email?.trim()) throw new Error("Email is required")

        const isUser = await USER.findOne({ email, _id: userId }).lean()

        if (!isUser) throw new Error("No user found")

        return { error: false, success: true, message: "User found", user: isUser }
    } catch (error) {
        return { error: true, success: false, message: error?.message || "Unalbe to get user details" }
    }
}

export const googleAuth = async ({ credentials }) => {
    try {
        if (!credentials?.trim()) throw new Error("Credentials is required")

        const ticket = await authClient.verifyIdToken({
            idToken: credentials,
            audience: process.env.GOOGLE_CLIENT_ID
        })

        const payload = ticket.getPayload()

        const isUser = await USER.findOne({ email: payload?.email })

        if (!isUser) {

            const password = await generateRandomPassword()

            const user = await registerUser({ email: payload?.email, name: payload?.name, password })

            if (user?.error) throw new Error(user?.message || "Unalbe to register user")

            await changeAvatar({ email: payload?.email, profilePic: payload?.picture })

        }

        const user = await USER.findOneAndUpdate({ email: payload?.email }, {
            $set: {
                "lastLogin.date": new Date()
            }
        })

        const token = jwt.sign({
            name: user.name,
            email: payload?.email,
            phone: user?.phone,
            userId: user._id
        }, process.env.JWT_SECRET)

        return { error: false, success: true, message: "Token generated", user, token }


    } catch (error) {
        return { error: true, success: false, message: error?.message || "Google login failed" }
    }
}