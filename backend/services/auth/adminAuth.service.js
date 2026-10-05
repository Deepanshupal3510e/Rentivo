import generateRandomPassword from "../../helpers/generatePassword.js"
import bcrypt from "bcryptjs"
import adminModel from "../../models/admin/admin.model.js"
import sendEmail from "../../config/mailSender/sendEmail.js"
import jwt from "jsonwebtoken"
import adminSessionModel from "../../models/admin/adminSession.model.js"
import mongoose from "mongoose"
import { success } from "zod"
import { generateOtp } from "../../helpers/generateOtp.js"
import { adminOtpModel } from "../../models/admin/adminOtp.model.js"


export const registerAdmin = async ({ name, email, phone, role, createdBy }) => {
    try {

        if (!email?.trim()) throw new Error("Emails is required")
        if (!name?.trim()) throw new Error("name is required")
        if (!phone) throw new Error("Phone is required")
        if (!role) throw new Error("Role is required")
        if (!createdBy) throw new Error("Created by is required")

        const adminExist = await adminModel.findOne({ $or: [{ email, phone }] })

        if (adminExist) {
            if (adminExist?.email) throw new Error("Email already exist")
            if (adminExist?.phone) throw new Error("phone already exist")
        }

        const isCreatedBy = await adminModel.findById(createdBy)

        if (!isCreatedBy) throw new Error("Admin Creation not allowed")

        const password = generateRandomPassword(10)




        const salt = bcrypt.genSaltSync(10)
        const hash = bcrypt.hashSync(password, salt)

        const admin = await adminModel.create({
            name,
            email,
            phone,
            role,
            createdBy,
            password: hash
        })


        sendEmail({
            template: "welcomeAdmin",
            email,
            subject: `Welcome ${name} on Rentivo As admin`,
            data: { name, role }
        })


        sendEmail({
            template: "adminPassword",
            email,
            subject: `Hello ${name}. Your Admin Account password`,
            data: { name, email, password }
        })

        if (!admin) throw new Error("Admin is required")


        return {
            error: false,
            success: true,
            message: "Admin created succesfully",
            admin
        }


    } catch (error) {
        return { error: true, success: false, message: error?.message || "Unable to register admin" }
    }
}

export const loginAdmin = async ({ email, password, reqInfo }) => {
    try {
        if (!email.trim()) throw new Error("Email is required")
        if (!password) throw new Error("password is required")

        const isAdmin = await adminModel.findOne({ email }, { password: 1 }).lean()

        if (!isAdmin) throw new Error("Invalid email or password")


        const isCorrectPassword = bcrypt.compareSync(password, isAdmin.password)


        if (!isCorrectPassword) throw new Error("Invalid email or password")

        const admin = await adminModel.findOne({ email })

        const token = jwt.sign({
            name: admin.name,
            email,
            phone: admin?.phone,
            adminId: admin._id
        }, process.env.JWT_SECRET)

        await adminSessionModel.create({
            person: admin._id,
            ipAddress: reqInfo.ip,
            userAgent: reqInfo.userAgent,

        })

        return { error: false, success: true, message: "These are admin details", admin, token }


    } catch (error) {
        return { error: true, success: false, message: error?.message || "Unable to login admin " }
    }
}

export const adminDetails = async ({ adminId }) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(adminId)) throw new Error("Invalid adminId")

        const admin = await adminModel.findById(adminId)

        if (!admin) throw new Error("No admin found")

        return { error: false, success: true, message: "These are admin details", admin }

    } catch (error) {
        return { error: true, success: false, message: error?.message || "Unable to load admin details" }
    }
}

export const logOut = async ({ adminId }) => {
    try {

        if (!mongoose.Types.ObjectId.isValid(adminId)) throw new Error("Invalid admin Id")

        const session = await adminSessionModel.findOneAndUpdate({ person: adminId, status: "active" }, {
            $set: {
                logoutAt: Date.now(),
                status: "logged_out"
            }
        })

        if (!session) throw new Error("Unable to logout")


        return { error: false, success: true, message: "Logout time saved" }

    } catch (error) {
        return { error: true, success: false, message: error?.message || "Unable to logout" }
    }
}

export const sendPasswordResetOtp = async ({ email }) => {
    try {
        if (!email.trim()) throw new Error("Email is required")

        const isAdmin = await adminModel.findOne({ email }, { name: 1, _id: 0 })

        if (!isAdmin) throw new Error("Otp sent to your email")

        const isOtpExist = await adminOtpModel.findOne({ email })

        if (isOtpExist) throw new Error("Otp already sended on mail")

        const otpData = generateOtp()

        const saved = await adminOtpModel.create({
            otp: otpData.otp,
            expiresAt: otpData?.expiredAt,
            email: email
        })

        if (!saved) throw new Error("Unable to save otp")

        const data = await sendEmail({
            email,
            subject: `Dear ${isAdmin.name} Your password reset otp`,
            template: "adminPasswordOtpTemplate",
            data : {
                name : isAdmin.name,
                otp : otpData.otp
            }
        })

        if (!data?.success) throw new Error("Unable to send otp")

        return {
            error: false,
            success: true,
            message: "Otp sended succesfully"
        }

    } catch (error) {
        return { error: true, success: false, message: error?.message || "Unalbe to send otp" }
    }
}

export const validateOtp = async ({ email, otp }) => {
    try {
        if (!email) throw new Error("Email is required")
        if (!otp) throw new Error("Otp is required")


        const otpData = await adminOtpModel.findOne({ email })
        if (!otpData) throw new Error("Otp expired")

        if (otpData.attempt >= 5) {
            await adminOtpModel.findOneAndDelete({ email })

            throw new Error("Otp Expired due to multipe wrong attmepts")
        }

        const now = Date.now()

        if (now > otpData?.expiresAt) throw new Error("Otp expired")

        if (Number(otpData?.otp) !== Number(otp)) {
            await adminOtpModel.findOneAndUpdate({ email }, {
                $inc: {
                    attempt: 1
                }
            })
            throw new Error("Invalid otp")
        }

        await adminOtpModel.findOneAndDelete({ email })

        return { error: false, success: true, message: "Otp verified succesfully" }

    } catch (error) {
        return { error: true, success: false, message: error?.message || "Unable to Verify Otp" }
    }
}

export const resetPassword = async ({ email, password }) => {
    try {

        if (!email) throw new Error("Email is required")
        if (!password) throw new Error("password is required")

        const isAdmin = await adminModel.findOne({ email }, { name: 1 })
        if (!isAdmin) throw new Error("No admin found")

        const salt = bcrypt.genSaltSync(10)
        const hash = bcrypt.hashSync(password, salt)


        const updated = await adminModel.findOneAndUpdate({ email }, {
            $set: {
                password: hash
            }
        })

        if (!updated) throw new Error("Unable to update password")

        sendEmail({
            email,
            template: "adminPasswordChanged",
            subject: `Dear ${isAdmin.name} Your account password has changed`,
            data: {
                name: isAdmin.name
            }
        })

        return { error: false, success: true, message: "password updated succesfully" }

    } catch (error) {
        return {
            error: true,
            success: false,
            message: error?.message || "Unable to save password"
        }
    }
}