import { z } from "zod";

export const verifyPhone = z.object({
  phone : z
    .string()
    .trim()
    .regex(/^\+?[1-9]\d{9,14}$/, "Invalid phone number"),
});