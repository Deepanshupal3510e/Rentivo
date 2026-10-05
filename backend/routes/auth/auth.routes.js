import { Router } from "express";
import userAuthRouter from "./userAuth.routes.js";
import adminAuthRouter from "./adminAuth.routes.js";


const authRouter = Router()


authRouter.use("/user" , userAuthRouter)
authRouter.use("/admin" , adminAuthRouter)


export default authRouter