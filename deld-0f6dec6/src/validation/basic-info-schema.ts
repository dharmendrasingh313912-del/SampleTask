import { z } from "zod";

export const updateBasicInfoSchema = z.object({
  businessName: z.string().min(1, "Business name is required").max(255, "Business name must be at most 255 characters"),
  phone: z
    .string()
    .refine(
      (val) => {
        if (val === "") return true;
        const phoneRegex = /^[\d\s\-()+ ]+$/;
        return phoneRegex.test(val);
      },
      {
        message: "Invalid phone number format"
      }
    )
    .refine(
      (val) => {
        if (val === "") return true;
        return val.length <= 20;
      },
      {
        message: "Phone number must be at most 20 characters"
      }
    )
    .optional()
    .or(z.literal("")),
  website: z
    .string()
    .refine((val) => val === "" || z.url().safeParse(val).success, {
      message: "Invalid URL format"
    })
    .optional()
    .or(z.literal("")),
  menuLink: z
    .string()
    .refine((val) => val === "" || z.url().safeParse(val).success, {
      message: "Invalid URL format"
    })
    .optional()
    .or(z.literal(""))
});

export type UpdateBasicInfoSchema = z.infer<typeof updateBasicInfoSchema>;
