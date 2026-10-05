
import { z } from "zod";

export const updatePermissionSchema = z.object({
    adminId: z
        .string()
        .min(1, "Admin ID is required"),

    permissions: z.record(
        z.string(),
        z.record(
            z.string(),
            z.boolean()
        )
    ),
});

