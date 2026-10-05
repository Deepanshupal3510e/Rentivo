import { z } from "zod";


export const createTeamValidationSchema = z.object({
    manager: z
        .string()
        .min(1, "Admin ID is required"),

    name: z.string()
        .min(1, "Team name is required"),

    description: z.string()
        .min(10, "Description should have 10 characters")
})