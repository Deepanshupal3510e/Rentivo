import { Router } from "express";
import authRouter from "./auth/auth.routes.js";



const appRouter = Router()


/// authentication
appRouter.use("/auth" , authRouter)




export default appRouter