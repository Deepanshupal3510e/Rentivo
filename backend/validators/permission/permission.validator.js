import { z } from "zod";



export const createPermissionKeyValidationSchema = z.object({
    name: z.string()
        .trim()
        .min(1, "Permission name is required")
})

export const assingValuesValidationSchema = z.object({
    permissionId: z.string()
        .trim()
        .min(1, "Permission ID is required"),

    values: z.array(
        z.string()
            .trim()
            .min(1, "Permission value cannot be empty")
    )
        .min(1, "At least one permission value is required")
})