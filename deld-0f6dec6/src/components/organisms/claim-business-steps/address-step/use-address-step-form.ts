import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { CANADIAN_PROVINCES, US_STATES } from "./address-constants";

const canadianPostalCodeRegex = /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTVXY][ -]?\d[ABCEGHJ-NPRSTVXY]\d$/i;
const usZipCodeRegex = /^\d{5}(-\d{4})?$/;

const CANADIAN_PROVINCES_SET = new Set(CANADIAN_PROVINCES);
const US_STATES_SET = new Set(US_STATES);

const addressStepFormSchema = z
  .object({
    address: z.string().max(128, { message: "Address must be at most 128 characters" }).optional(),
    aptSuiteOther: z.string().max(64, { message: "Apt/Suite/Other must be at most 64 characters" }).optional(),
    city: z.string().min(1, { message: "City is required" }).max(64, { message: "City must be at most 64 characters" }),
    state: z
      .string()
      .min(1, { message: "State is required" })
      .max(64, { message: "State must be at most 64 characters" }),
    zipCode: z
      .string()
      .min(1, { message: "ZIP code is required" })
      .max(16, { message: "ZIP code must be at most 16 characters" }),
    country: z.string().min(1, { message: "Country is required" })
  })
  .refine(
    (data) => {
      if (data.country === "Canada") {
        return canadianPostalCodeRegex.test(data.zipCode);
      } else if (data.country === "United States") {
        return usZipCodeRegex.test(data.zipCode);
      }
      return true;
    },
    {
      message: "This field is invalid",
      path: ["zipCode"]
    }
  )
  .refine(
    (data) => {
      if (data.country === "Canada") {
        return CANADIAN_PROVINCES_SET.has(data.state as (typeof CANADIAN_PROVINCES)[number]);
      } else if (data.country === "United States") {
        return US_STATES_SET.has(data.state as (typeof US_STATES)[number]);
      }
      return true;
    },
    {
      message: "Please select a valid state/province from the list",
      path: ["state"]
    }
  );

type AddressStepFormValues = z.infer<typeof addressStepFormSchema>;

function useAddressStepForm(address?: Partial<AddressStepFormValues>) {
  return useForm<AddressStepFormValues>({
    resolver: zodResolver(addressStepFormSchema),
    values: {
      address: address?.address ?? "",
      aptSuiteOther: address?.aptSuiteOther ?? "",
      city: address?.city ?? "",
      state: address?.state ?? "",
      zipCode: address?.zipCode ?? "",
      country: address?.country ?? "Canada"
    },
    mode: "onTouched"
  });
}

export { type AddressStepFormValues, useAddressStepForm };
