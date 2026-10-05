import { Router } from "express";
import adminRoutes from "./admin/admin.Routes.js";
import { adminAuth } from "../../middlewares/adminAuth.js";
import permissionRouter from "./permissions/permission.routes.js";


const adminRouter = Router()



adminRouter.use("/", adminAuth, adminRoutes)
adminRouter.use("/permissions", adminAuth, permissionRouter)




export default adminRouter