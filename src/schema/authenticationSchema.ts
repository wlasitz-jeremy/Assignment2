import { z } from "zod";

export const authenticationSchema = z.object({
    email: z
        .string()
        .trim()
        .email("Enter a valid email address."),

    passWord: z
        .string()
        .min(8, "Password must be at least 8 characters."),

});

export type AuthenticationForm = z.infer<typeof authenticationSchema>;
