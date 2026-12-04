/*
 * File: lib/authSchemas.ts
 * Author: Douglas Dickens
 * Date: 2026-12-03
 * Description: This file defines the validation rules for the login and
 * create account forms using Zod. Its inputs are the raw form values: email,
 * password and, for sign-up, the confirm-password field. Each schema checks
 * those values against its rules and collects an error message for every
 * rule that fails. The output is two schemas that the login page calls with
 * safeParse() to get either clean data or a list of errors.
 */

import { z } from "zod";

// ---- Log in: valid email + any password ----
export const loginSchema = z.object({
  email: z.email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password."),
});

// ---- Create account: stronger password + matching confirmation ----
export const signupSchema = z
  .object({
    email: z.email("Enter a valid email address."),
    password: z.string().min(8, "Password must be at least 8 characters."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match.",
    path: ["confirmPassword"],
  });

// ---- Types worked out from the schemas ----
export type LoginValues = z.infer<typeof loginSchema>;
export type SignupValues = z.infer<typeof signupSchema>;