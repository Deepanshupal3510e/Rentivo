import mongoose from "mongoose"
import { assignValue, createKey, getAllPermission, permissionDetailsById, pullValue } from "../../services/permission/permission.service.js"


export const handleGetAllPermissions = async (req, res, next) => {
    try {
        const getSerivceRes = await getAllPermission()

        if (getSerivceRes?.error) {
            return res.status(400).json({
                message: getSerivceRes?.message || "Unable to get permissions",
                error: true,
                success: false
            })
        }

        return res.status(200).json({
            message: getSerivceRes?.message || "These are all permissions",
            error: false,
            success: true,
            permissions: getSerivceRes?.permissions
        })

    } catch (error) {
        next(error)
    }
}


export const handleCreatePermissionKey = async (req, res, next) => {
    try {
        const { name } = req.validatedData
        const { adminId } = req.admin

        const createKeyRes = await createKey({ name, createdBy: adminId })


        if (createKeyRes?.error) {
            return res.status(400).json({
                message: createKeyRes?.message || "Unable to create key",
                error: true,
                succes: false,
            })
        }


        return res.status(201).json({
            message: createKeyRes?.message || "Permission Key created succesfully",
            error: false,
            success: true,
            permission: createKeyRes?.permission
        })

    } catch (error) {
        next(error)
    }
}


export const handleAssignValues = async (req, res, next) => {
    try {
        const { permissionId, values } = req.validatedData
        const { adminId } = req.admin

        const assingValueRes = await assignValue({ permissionId, values, assignerId: adminId })

        if (assingValueRes?.error) {
            return res.status(400).json({
                message: assingValueRes?.message || "Unable to assing values",
                error: true,
                success: false
            })
        }

        return res.status(200).json({
            message: assingValueRes?.message || "Value succesfully assigned to permission",
            error: false,
            success: true,
            ...assingValueRes?.data
        })


    } catch (error) {
        next(error)
    }
}


export const handleRemoveValues = async (req, res, next) => {
    try {


        const { permissionId, values } = req.validatedData
        const { adminId } = req.admin

        const removeValueRes = await pullValue({ permissionId, values, assignerId: adminId })


        if (removeValueRes?.error) {
            return res.status(400).json({
                message: removeValueRes?.message || "Unable to remove values",
                error: true,
                success: false
            })
        }

        return res.status(200).json({
            message: removeValueRes?.message || "Value succesfully removed from permission",
            error: false,
            success: true,
            ...removeValueRes?.data
        })


    } catch (error) {
        next(error)
    }
}

export const handleGetPermissionDetailsById = async (req, res, next) => {
    try {
        const { permissionId } = req.query

        if (!mongoose.Types.ObjectId.isValid(permissionId)) {
            return res.status(400).json({
                message: "Invalid permission Id",
                error: true,
                success: false
            })
        }

        const detailsRes = await permissionDetailsById({ permissionId })

        if (detailsRes?.error) {
            return res.status(400).json({
                message: detailsRes?.message || "Unable to get details",
                error: true,
                success: false
            })
        }

        return res.status(200).json({
            message: detailsRes?.message || "Permission Details fethced successfully",
            error: false,
            success: true,
            permission: detailsRes?.permission
        })


    } catch (error) {
        next(error)
    }
}