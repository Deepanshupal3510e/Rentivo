import z from "zod";
import { verifyEmail } from "../common/email.validator.js";
import { verifyPhone } from "../common/phone.validator.js";
import verifyPassword from "../common/password.validator.js";



export const adminRegisterSchema = z.object({
  email: verifyEmail,

  name: z.string("Name is required"),

  phone : verifyPhone,

  role : z.string("role is required"),



});



export const adminLogiSchema = z.object({
  email : verifyEmail,
  password : z.string("Password is required")
})

export const adminforgotPasswordSchema = z.object({
  email: verifyEmail
})


export const adminresetPasswordSchema = z.object({
  email: verifyEmail,

  otp: z
    .string()
    .regex(/^\d{4}$/, "OTP must be exactly 4 digits"),

  password: verifyPassword

})