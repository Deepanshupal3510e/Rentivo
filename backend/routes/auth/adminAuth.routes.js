import { Router } from "express"
import { handleAdminLogin, handleGetAdminDetails, handleLogout, handlePasswordOtpSend, handleRegisterAdmin, handleResetPassword } from "../../controllers/auth/adminAuth.controller.js"
import { validate } from "../../middlewares/validator.js"
import { adminforgotPasswordSchema, adminLogiSchema, adminRegisterSchema, adminresetPasswordSchema } from "../../validators/auth/adminAuth.validator.js"
import { reqInfo } from "../../middlewares/reqInfo.js"
import { adminAuth } from "../../middlewares/adminAuth.js"



const adminAuthRouter = Router()



adminAuthRouter.post("/register", validate(adminRegisterSchema), handleRegisterAdmin)
adminAuthRouter.post("/login", validate(adminLogiSchema), reqInfo, handleAdminLogin)
adminAuthRouter.get("/details", adminAuth, handleGetAdminDetails)
adminAuthRouter.get("/logout", adminAuth, handleLogout)
adminAuthRouter.post("/forgot-password", validate(adminforgotPasswordSchema), handlePasswordOtpSend)
adminAuthRouter.post("/reset-password", validate(adminresetPasswordSchema), handleResetPassword)


export default adminAuthRouter