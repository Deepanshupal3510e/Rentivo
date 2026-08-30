import { Router } from "express";
import { handleLogOut, handleRegisterUser, handleSendEmailVerificationOtp, handleUserLogin } from "../../controllers/auth/userAuth.controller.js";
import { validate } from "../../middlewares/validator.js";
import { emailVerificationSchema, userLoginSchema, userRegisterSchema } from "../../validators/auth/userAuth.validator.js";


const userAuthRouter = Router()



userAuthRouter.post("/register" , validate(userRegisterSchema), handleRegisterUser)
userAuthRouter.post("/verify-email" , validate(emailVerificationSchema), handleSendEmailVerificationOtp)
userAuthRouter.post("/login" , validate(userLoginSchema), handleUserLogin)
userAuthRouter.get("/logout" , handleLogOut)





export default userAuthRouter