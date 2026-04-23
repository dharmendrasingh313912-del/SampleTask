import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const createAccountStepFormSchema = z.object({
  firstName: z
    .string()
    .min(1, { message: "First name is required" })
    .max(64, { message: "First name must be at most 64 characters" })
    .regex(/^\p{L}[\p{L}\s]*$/u, {
      message: "First name must start with a letter and contain only letters and whitespace"
    }),
  lastName: z
    .string()
    .min(1, { message: "Last name is required" })
    .max(64, { message: "Last name must be at most 64 characters" })
    .regex(/^\p{L}[\p{L}\s]*$/u, {
      message: "Last name must start with a letter and contain only letters and whitespace"
    }),
  email: z.email({ message: "Invalid email address" }).min(1, { message: "Email is required" }),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters" })
    .max(128, { message: "Password must be at most 128 characters" })
});

type CreateAccountStepFormValues = z.infer<typeof createAccountStepFormSchema>;

function useCreateAccountStepForm(account?: Partial<CreateAccountStepFormValues>) {
  return useForm<CreateAccountStepFormValues>({
    resolver: zodResolver(createAccountStepFormSchema),
    values: {
      firstName: account?.firstName ?? "",
      lastName: account?.lastName ?? "",
      email: account?.email ?? "",
      password: account?.password ?? ""
    },
    mode: "onTouched"
  });
}

export { type CreateAccountStepFormValues, useCreateAccountStepForm };
