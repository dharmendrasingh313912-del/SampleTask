import { z } from "zod";

export const updateCategoriesSchema = z.object({
  categories: z
    .array(z.string().min(1, "Category cannot be empty").max(64, "Category must be at most 64 characters"))
    .min(1, "At least one category is required")
    .max(3, "Maximum 3 categories allowed")
});

export type UpdateCategoriesSchema = z.infer<typeof updateCategoriesSchema>;
