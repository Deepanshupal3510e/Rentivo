import { Router } from "express";
import { handleRegisterUser } from "../../controllers/auth/userAuth.controller.js";
import { validate } from "../../middlewares/validator.js";
import { userRegisterSchema } from "../../validators/auth/userAuth.validator.js";


const userAuthRouter = Router()



userAuthRouter.post("/register" , validate(userRegisterSchema), handleRegisterUser)





export default userAuthRouter