import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const specialtiesStepFormSchema = z.object({
  description: z
    .string()
    .trim()
    .min(1, { message: "Description is required" })
    .min(15, { message: "Description must be at least 15 characters" })
});

type SpecialtiesStepFormValues = z.infer<typeof specialtiesStepFormSchema>;

function useSpecialtiesStepForm(specialties?: Partial<SpecialtiesStepFormValues>) {
  return useForm<SpecialtiesStepFormValues>({
    resolver: zodResolver(specialtiesStepFormSchema),
    values: {
      description: specialties?.description ?? ""
    },
    mode: "onSubmit"
  });
}

export { type SpecialtiesStepFormValues, useSpecialtiesStepForm };
