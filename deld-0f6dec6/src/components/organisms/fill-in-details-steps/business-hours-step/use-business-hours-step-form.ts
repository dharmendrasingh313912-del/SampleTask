import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { businessHoursDataSchema } from "@/validation/business-hours-schema";

type BusinessHoursStepFormData = z.infer<typeof businessHoursDataSchema>;

function useBusinessHoursStepForm() {
  return useForm<BusinessHoursStepFormData>({
    resolver: zodResolver(businessHoursDataSchema),
    mode: "onSubmit",
    defaultValues: {
      Monday: { isOpen: true, is24Hours: false, timeRanges: [{ openTime: "", closeTime: "" }] },
      Tuesday: { isOpen: true, is24Hours: false, timeRanges: [{ openTime: "", closeTime: "" }] },
      Wednesday: { isOpen: true, is24Hours: false, timeRanges: [{ openTime: "", closeTime: "" }] },
      Thursday: { isOpen: true, is24Hours: false, timeRanges: [{ openTime: "", closeTime: "" }] },
      Friday: { isOpen: true, is24Hours: false, timeRanges: [{ openTime: "", closeTime: "" }] },
      Saturday: { isOpen: true, is24Hours: false, timeRanges: [{ openTime: "", closeTime: "" }] },
      Sunday: { isOpen: true, is24Hours: false, timeRanges: [{ openTime: "", closeTime: "" }] }
    }
  });
}

export { type BusinessHoursStepFormData, useBusinessHoursStepForm };
