import { Router } from "express";
import { handleGetUserDetails, handleGoogleAuth, handleLogOut, handleRegisterUser, handleSendEmailVerificationOtp, handleUserLogin } from "../../controllers/auth/userAuth.controller.js";
import { validate } from "../../middlewares/validator.js";
import { emailVerificationSchema, userLoginSchema, userRegisterSchema } from "../../validators/auth/userAuth.validator.js";
import { userAuth } from "../../middlewares/userAuth.js";


const userAuthRouter = Router()



userAuthRouter.post("/register" , validate(userRegisterSchema), handleRegisterUser)
userAuthRouter.post("/verify-email" , validate(emailVerificationSchema), handleSendEmailVerificationOtp)
userAuthRouter.post("/login" , validate(userLoginSchema), handleUserLogin)
userAuthRouter.post("/google" ,  handleGoogleAuth)
userAuthRouter.get("/logout" , handleLogOut)
userAuthRouter.get("/details" , userAuth ,  handleGetUserDetails)





export default userAuthRouter