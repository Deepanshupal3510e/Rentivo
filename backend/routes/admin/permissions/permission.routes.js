
import { Router } from "express"
import { handleAssignValues, handleCreatePermissionKey, handleGetAllPermissions, handleGetPermissionDetailsById, handleRemoveValues } from "../../../controllers/permission/permission.controller.js"
import { validate } from "../../../middlewares/validator.js"
import { assingValuesValidationSchema, createPermissionKeyValidationSchema } from "../../../validators/permission/permission.validator.js"


const permissionRouter = Router()

permissionRouter.get("/all", handleGetAllPermissions)
permissionRouter.get("/details" , handleGetPermissionDetailsById)
permissionRouter.post("/create", validate(createPermissionKeyValidationSchema), handleCreatePermissionKey)
permissionRouter.post("/assing-values", validate(assingValuesValidationSchema), handleAssignValues)
permissionRouter.post("/remove-values", validate(assingValuesValidationSchema), handleRemoveValues)


export default permissionRouter