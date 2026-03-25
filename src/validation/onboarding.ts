import {z} from "zod";

const nameRegex=  /^[\p{L}][\p{L}\s'-]{1,}$/u;

export const step1Schema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters long").regex(nameRegex, "Name contains invalid characters"),
    surname: z.string().min(2, "Surname must be at least 2 characters long").regex(nameRegex, "Surname contains invalid characters"),
    zodiac: z.string().min(1, "Zodiac sign is required"),
});

export const step2Schema = z.object({
    department: z.string().min(1, "Department is required"),
    roleTitle: z.string().min(2, "Role title must be at least 2 characters long"),
});

export const fullOnboardingSchema = step1Schema.and(step2Schema);

export type Step1Values = z.infer<typeof step1Schema>;
export type Step2Values = z.infer<typeof step2Schema>;
export type OnboardingValues = z.infer<typeof fullOnboardingSchema>;