import { z } from "zod";

export const verifyEmail = z
  .string()
  .trim()
  .email("Invalid email address");