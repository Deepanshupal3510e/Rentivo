import { success } from "zod";
import adminModel from "../models/admin/admin.model.js";

export const requirePermission = (resource, action) => {
    return async (req, res, next) => {



        if (!req?.admin?.adminId) {
            return res.status(400).json({
                message: "AdminId is required",
                error: true,
                success: false
            })
        }
        const admin = await adminModel.findById(req.admin?.adminId).select("permissions status")

        if (admin?.status != "active") {
            return res.status(400).jsobn({
                message: `Your status is ${admin?.status}. Unable to perform actions`,
                error: true,
                success: false
            })
        }

        const hasPermission =
            admin.permissions?.[resource]?.[action];

        if (!hasPermission) {
            return res.status(403).json({
                success: false,
                message: "You don't have permission to perform this action",
            });
        }
        next();
    };
};