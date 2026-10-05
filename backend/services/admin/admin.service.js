import mongoose from "mongoose"
import adminModel from "../../models/admin/admin.model.js"




export const getAllAdmins = async ({ adminId, page = 1, limit = 20 }) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(adminId)) throw new Error("AdminId is required")

        const isAdmin = await adminModel.findById(adminId).select("permissions")

        if (!isAdmin) throw new Error("Unauthorized access")

        // if (!isAdmin.permissions.read) throw new Error("Admin read access denied for you")

        page = Number(page) || 1
        limit = Number(limit) || 20

        const totalAdmin = await adminModel.countDocuments()
        const totalPages = Math.ceil(totalAdmin / limit)

        const admins = await adminModel.find({}, {
            name: 1,
            email: 1,
            phone: 1,
            team: 1,
            teamId: 1,
            role: 1,
            status: 1,
            createdBy: 1,
        }).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit)

        return {
            error: false,
            success: true,
            admins,
            pagination: {
                page,
                totalPages,
                limit,
                currentPage: page,
            }
        }


    } catch (error) {
        return { error: true, success: false, message: error?.message || "Unable to read admins" }
    }
}

export const assignPermission = async ({ adminId, permissions }) => {

    try {
        if (!mongoose.Types.ObjectId.isValid(adminId)) throw new Error("Invalid admin Id")


        const isAdmin = await adminModel.findById(adminId).select("permissions")

        if (!isAdmin) throw new Error("No admin found to assign permission")

        let oldprmsn = isAdmin.permissions

        oldprmsn = { ...oldprmsn, ...permissions }

        isAdmin.permissions = oldprmsn

        isAdmin.save()

        return {
            error: false,
            success: true,
            message: "Permission setted succesfully",
            newPermissions: oldprmsn,
        }

    } catch (error) {
        return { error: true, success: false, message: error?.message || "Unable to assign permission" }
    }
}

