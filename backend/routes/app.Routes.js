import { Router } from "express";
import authRouter from "./auth/auth.routes.js";
import adminRouter from "./admin/admin.Routes.js";



const appRouter = Router()


/// authentication
appRouter.use("/auth" , authRouter)
appRouter.use("/admin" , adminRouter)




export default appRouter