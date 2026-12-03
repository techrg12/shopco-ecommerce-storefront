import { z } from "zod";
import { emailRegex } from "../utils/Regex";

export const checkoutSchema = z.object({
    firstName: z.string().trim().min(1, "First name is required").max(30, "First name is too long"),
    lastName: z.string().trim().min(1, "Last name is required").max(30, "Last name is too long"),
    email: z.string().trim().min(1, "Email is required").regex(emailRegex, "Invalid email address"),
    address: z.string().trim().min(5, "Enter your street address"),
    city: z.string().trim().min(2, "City is required"),
    zipCode: z.string().trim().regex(/^[A-Za-z0-9 -]{3,10}$/, "Enter a valid zip code"),
});

export const contactSchema = z.object({
    name: z.string().trim().min(2, "Name is required"),
    email: z.string().trim().min(1, "Email is required").regex(emailRegex, "Invalid email address"),
    subject: z.string().trim().min(3, "Subject is required"),
    message: z.string().trim().min(10, "Message must be at least 10 characters"),
});

export const newsletterSchema = z.object({
    email: z.string().trim().min(1, "Email is required").regex(emailRegex, "Invalid email address"),
});

export const addressSchema = z.object({
    label: z.string().trim().min(2, "Give this address a name"),
    street: z.string().trim().min(5, "Street address is required"),
    city: z.string().trim().min(2, "City is required"),
    state: z.string().trim().min(2, "State is required"),
    zipCode: z.string().trim().regex(/^[A-Za-z0-9 -]{3,10}$/, "Enter a valid zip code"),
    country: z.string().trim().min(2, "Country is required"),
});
