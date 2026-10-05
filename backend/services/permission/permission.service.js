import mongoose from "mongoose"
import adminModel from "../../models/admin/admin.model.js"
import permissionModel from "../../models/permission/permission.model.js"
import { success } from "zod"



export const createKey = async ({ name, createdBy }) => {
    try {
        if (!name.trim()) throw new Error("name is required")
        if (!mongoose.Types.ObjectId.isValid(createdBy)) throw new Error("Invalid Creator Id")


        const admin = await adminModel.findOne({ _id: createdBy, accountType: "super_admin" })
        if (!admin) throw new Error("No authorized person found to create Permission")

        const permission = await permissionModel.create({
            name,
            createdBy
        })

        if (!permission) throw new Error("Unable to create Permission")

        return {
            error: false,
            success: true,
            message: "Permission Created Successfully",
            permission
        }

    } catch (error) {
        return { error: true, success: false, message: error?.message || "Unalbe to create permission key" }
    }
}


export const assignValue = async ({ permissionId, values, assignerId }) => {
    try {

        if (!mongoose.Types.ObjectId.isValid(permissionId)) throw new Error("Invalid permission Id")
        if (!mongoose.Types.ObjectId.isValid(assignerId)) throw new Error("Invalid assigner Id")
        if (!Array.isArray(values)) throw new Error("values should be array")
        if (values?.length < 1) throw new Error("Min One value is required")


        const validateAdmin = await adminModel.findOne({ _id: assignerId, accountType: "super_admin" })
        if (!validateAdmin) throw new Error("No authorized person found to assign values")

        const isPermission = await permissionModel.findById(permissionId)
        if (!isPermission) throw new Error("No permission found to assign values")


        const normalizedValues = []
        const notUnique = []

        values.forEach((value) => {
            const normalizedValue = value.trim().toLowerCase()

            const exists = isPermission.values.some(
                (v) => v.toLowerCase() === normalizedValue
            )

            if (exists) {
                notUnique.push(normalizedValue)
            } else {
                normalizedValues.push(normalizedValue)
            }
        })

        const updatedPermission = await permissionModel.findByIdAndUpdate(permissionId, {
            $push: {
                values: normalizedValues
            }
        }, { new: true })

        if (!updatedPermission) throw new Error("Unable to update permission")

        return {
            error: false,
            success: true,
            message: "Permission updated succesfully",
            data: {
                permission: updatedPermission,
                notUnique,
                totalInserted: normalizedValues?.length,
            }
        }

    } catch (error) {
        return { error: true, success: false, message: error?.message || "Unable to assing values" }
    }
}


export const pullValue = async ({ permissionId, values, assignerId }) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(permissionId)) {
            throw new Error("Invalid permission Id")
        }

        if (!mongoose.Types.ObjectId.isValid(assignerId)) {
            throw new Error("Invalid assigner Id")
        }

        if (!Array.isArray(values)) {
            throw new Error("Values should be an array")
        }

        if (values.length < 1) {
            throw new Error("Min one value is required")
        }

        const validateAdmin = await adminModel.findOne({
            _id: assignerId,
            accountType: "super_admin"
        }).select("_id")

        if (!validateAdmin) {
            throw new Error("No authorized person found to remove values")
        }

        const permission = await permissionModel.findById(permissionId).select("values")

        if (!permission) {
            throw new Error("No permission found")
        }

        const normalizedValues = [
            ...new Set(
                values
                    .filter(value => typeof value === "string")
                    .map(value => value.trim().toLowerCase())
                    .filter(Boolean)
            )
        ]

        if (!normalizedValues.length) {
            throw new Error("No valid values provided")
        }

        const existingValues = new Set(
            permission.values.map(value => value.trim().toLowerCase())
        )

        const notFound = normalizedValues.filter(
            value => !existingValues.has(value)
        )

        const valuesToRemove = normalizedValues.filter(
            value => existingValues.has(value)
        )

        if (!valuesToRemove.length) {
            return {
                error: false,
                success: true,
                message: "None of the provided values exist",
                data: {
                    permission,
                    notFound,
                    totalRemoved: 0
                }
            }
        }

        const updatedPermission = await permissionModel.findByIdAndUpdate(
            permissionId,
            {
                $pull: {
                    values: {
                        $in: valuesToRemove
                    }
                }
            },
            {
                new: true,
                runValidators: true
            }
        )

        if (!updatedPermission) {
            throw new Error("Unable to remove permission values")
        }

        return {
            error: false,
            success: true,
            message: "Permission values removed successfully",
            data: {
                permission: updatedPermission,
                notFound,
                totalRemoved: valuesToRemove.length
            }
        }

    } catch (error) {
        return {
            error: true,
            success: false,
            message: error?.message || "Unable to remove permission values"
        }
    }
}

export const getAllPermission = async () => {
    try {
        const permissions = await permissionModel.find()


        if (permissions?.length < 1) throw new Error("No permission exists")

        return {
            error: false,
            sucess: true,
            permissions,
            message: "These are all permissions"
        }
    } catch (error) {
        return { error: true, success: false, message: error?.message || "Unable to get permissions" }
    }
}

export const permissionDetailsById = async ({ permissionId }) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(permissionId)) throw new Error("Invalid permission Id")

        const permission = await permissionModel.findById(permissionId).populate({
            path: "createdBy",
            select: "name email phone"
        })
        if (!permission) throw new Error("No permission found")

        return { error: false, succes: true, message: "permission details fetched succesfully", permission }

    } catch (error) {
        return { error: true, success: false, message: error?.message || "Unable to get permission details" }
    }
}