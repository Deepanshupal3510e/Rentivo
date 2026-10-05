import mongoose from "mongoose"
import { assignPermission, getAllAdmins } from "../../services/admin/admin.service.js"
import { adminDetails, registerAdmin } from "../../services/auth/adminAuth.service.js"
import { success } from "zod"


export const handleGetAllAdmins = async (req, res, next) => {
    try {
        const { page = 1, limit = 20 } = req.query
        const { adminId } = req.admin

        const adminServicesRes = await getAllAdmins({ adminId, page, limit })


        if (adminServicesRes?.error) {
            return res.status(400).json({
                message: adminServicesRes?.message || "Unable to get Admin data",
                error: true,
                success: false
            })
        }

        return res.status(200).json({
            message: adminServicesRes.message || "These are admin data",
            error: false,
            success: true,
            admins: adminServicesRes.admins,
            pagination: adminServicesRes.pagination
        })
    } catch (error) {
        next(error)
    }
}

export const handleCreateAdmin = async (req, res, next) => {
    try {
        const { name, email, phone, role } = req.validatedData
        const { adminId } = req.admin

        const registerRes = await registerAdmin({ email, name, phone, role, createdBy: adminId })

        if (registerRes?.error) {
            return res.status(400).json({
                message: registerRes?.message || "Unable to create Admin",
                error: true,
                success: false
            })
        }

        return res.status(200).json({
            message: registerRes?.message || "Admin created Succesfully",
            error: false,
            success: true,
            admin: registerRes?.admin
        })

    } catch (error) {
        next(error)
    }
}

export const handleAssignPermissions = async (req, res, next) => {
    try {
        const permissionServiceRes = await assignPermission(req.validatedData)

        if (permissionServiceRes?.error) {
            return res.status(400).json({
                message: permissionServiceRes?.message || "Unable to assing permissions",
                error: true,
                success: false
            })
        }

        return res.status(200).json({
            message: permissionServiceRes?.message || "Permission assigned succesfully",
            error: false,
            success: true,
            newPermissions: permissionServiceRes?.newPermissions
        })

    } catch (error) {
        next(error)
    }
}

export const handleFetchAdminDetails = async (req, res, next) => {
    try {
        const { adminId } = req.body

        if (!adminId) {
            return res.status(400).json({
                message: "Admin Id is required",
                error: true,
                success: false
            })
        }


        const detailsRes = await adminDetails({adminId})

        if(detailsRes?.error){
            return res.status(400).json({
                message : detailsRes?.message || "Unable to get admin details",
                error : true,
                success : false
            })
        }


        return res.status(200).json({
            message : detailsRes?.message || "These are admin details",
            error : false,
            success : true,
            admin : detailsRes?.admin
        })

    } catch (error) {
        next(error)
    }
}