import * as z from "zod";

export const Form1Schema = z.object({
    firstName: z.string().trim().min(2, "Enter atleast 2 characters").regex(/^\p{L}+$/u, "Use letters only."),
    lastName: z.string().trim().min(2, "Enter atleast 2 characters").regex(/^\p{L}+$/u, "Use letters only."),
    email: z.string().trim().toLowerCase().pipe(z.email("enter a valid address"))
})
export const Form2Schema = z.object({
    password: z
    .string()
    .min(8, "Use at least 8 characters.")
    .regex(/[A-Z]/, "Add an uppercase letter.")
    .regex(/[a-z]/, "Add a lowercase letter.")
    .regex(/[0-9]/, "Add a number.")
    .regex(/[^A-Za-z0-9\s]/, "Add a special character."),
    confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
    when: () => true
  });
export const Form3Schema = z.object({
    phoneNumber: z.string().regex(/^\d{8}$/, "Enter exactly 8 digits."),
    dateOfBirth: z.iso.date("choose a valid date"),
    profileImage: z.file().max(1024 * 1024, "File must be 5MB or smaller")
})

export const FormSchema = z.object({
    ...Form1Schema.shape,
    ...Form2Schema.shape,
    ...Form3Schema.shape,
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
    when: () => true
  });
// export type FormValues = z.infer<typeof FormSchema>;
export type FormValues = {
    email: string
    firstName: string
    lastName: string
    phoneNumber: string
    dateOfBirth: string
    profileImage: File
    password: string
    confirmPassword: string
}

export type FormPayload = {
    email: string
    firstName: string
    lastName: string
    phoneNumber: string
    dateOfBirth: string
    profileImage: string
}