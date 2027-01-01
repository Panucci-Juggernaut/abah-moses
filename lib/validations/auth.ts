import { z } from "zod";

const email = z
  .string("Enter your email.")
  .trim()
  .toLowerCase()
  .min(1, "Enter your email.")
  .max(254, "Enter a valid email.")
  .pipe(z.email("Enter a valid email."));

const MAX_PASSWORD = 128;

export const signInSchema = z.object({
  email,
  // The minimum length for new passwords is deliberately not revealed here.
  password: z
    .string("Enter your password.")
    .min(1, "Enter your password.")
    .max(MAX_PASSWORD, "Password is too long."),
});

export const newOwnerSchema = z.object({
  email,
  name: z
    .string()
    .trim()
    .max(100, "Name must be at most 100 characters.")
    .transform((name) => name || undefined),
  password: z
    .string()
    .min(12, "Password must be at least 12 characters.")
    .max(MAX_PASSWORD, `Password must be at most ${MAX_PASSWORD} characters.`),
});
