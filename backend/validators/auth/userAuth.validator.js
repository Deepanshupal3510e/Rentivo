import { z } from "zod";

import { verifyEmail } from "../common/email.validator.js";
import { verifyPhone } from "../common/phone.validator.js";
import verifyPassword from "../common/password.validator.js";

export const userRegisterSchema = z.object({
  email: verifyEmail,

  name: z.string("Name is required"),

  password: verifyPassword,

  otp: z
    .string()
    .regex(/^\d{4}$/, "OTP must be exactly 4 digits"),
});


export const userLoginSchema = z.object({
  email: verifyEmail,

  password: verifyPassword,

  isRemember: z.boolean()
});


export const emailVerificationSchema = z.object({
  email: verifyEmail,
  name : z.string("Name is required"),
  password : verifyPassword
})