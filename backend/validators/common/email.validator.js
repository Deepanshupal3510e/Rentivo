import { z } from "zod";

export const verifyEmail = z.object({
  email: z
    .string()
    .trim()
    .email("Invalid email address"),
});