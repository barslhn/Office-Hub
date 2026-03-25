import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required.")
    .refine((val) => !/\s/.test(val), "Email cannot contain spaces.")
    .refine((val) => val.includes("@"), "Email must contain @.")
    .refine(
      (val) => val.toLowerCase().endsWith("@neonapps.com"),
      "Email must end with @neonapps.com."
    ),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters long.")
    .regex(/[A-Z]/, "Password must include at least 1 uppercase letter.")
    .regex(
      /[!@#$%^&*()_\-+=[\]{};':"\\|,.<>/?]/,
      "Password must include at least 1 special character."
    ),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
