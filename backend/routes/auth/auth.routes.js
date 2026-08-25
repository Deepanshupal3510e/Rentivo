import { Router } from "express";
import userAuthRouter from "./userAuth.routes.js";


const authRouter = Router()


authRouter.use("/user" , userAuthRouter)


export default authRouter