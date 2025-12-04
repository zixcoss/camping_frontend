import { z } from "zod";

export const campingSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters long"),
  price: z.number().min(0, "Price must be a positive number"),
  description: z
    .string()
    .max(1000, "Description must be at most 1000 characters long"),
  category: z.string().min(1, "Category is required"),
  lat: z.number(),
  lng: z.number(),
  image: z.any(),
});

export const profileSchema = z.object({
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters long")
    .max(30, "First name must be at most 30 characters long"),
  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters long")
    .max(30, "Last name must be at most 30 characters long"),
  // email: z.string().email("Invalid email address"),
  // phone: z.string().min(10, "Phone number must be at least 10 digits long"),
});
