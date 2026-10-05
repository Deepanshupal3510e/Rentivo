import { Router } from "express";
import { handleAssignPermissions, handleCreateAdmin, handleFetchAdminDetails, handleGetAllAdmins } from "../../../controllers/admin/admin.controller.js";
import { requirePermission } from "../../../middlewares/checkPermission.js";
import { validate } from "../../../middlewares/validator.js";
import { updatePermissionSchema } from "../../../validators/admin/admin.validator.js";
import { adminRegisterSchema } from "../../../validators/auth/adminAuth.validator.js";



const adminRoutes = Router()


adminRoutes.get("/all", requirePermission("admin", "read"), handleGetAllAdmins)
adminRoutes.post("/create", requirePermission("admin", "creation"), validate(adminRegisterSchema)  , handleCreateAdmin)
adminRoutes.post("/assign-permission", requirePermission("admin", "changePermission"), validate(updatePermissionSchema), handleAssignPermissions)
adminRoutes.post("/details" , handleFetchAdminDetails)


export default adminRoutes