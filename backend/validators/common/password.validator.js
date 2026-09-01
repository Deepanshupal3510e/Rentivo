import { z } from "zod";

const verifyPassword = z
  .string()
  .min(8, "Password must be at least 8 characters long")
  .max(15 , "password must be less then 15 characters")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/\d/, "Password must contain at least one digit")
  .regex(
    /[^A-Za-z0-9]/,
    "Password must contain at least one special character"
  );

export default verifyPassword;