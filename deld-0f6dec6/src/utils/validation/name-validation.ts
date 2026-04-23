import { z } from "zod";

/**
 * Zod schema for validating names (first name, last name, etc.).
 * Allows letters (including Unicode), spaces, hyphens, and apostrophes.
 * Automatically trims whitespace.
 */
export const nameValidation = z
  .string()
  .min(1, "Name is required")
  .regex(/^[\p{L}\s'-]+$/u, "Name can only contain letters, spaces, hyphens, and apostrophes")
  .trim();
