import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const provideCredentialsStepFormSchema = z.object({
  email: z.email({ message: "Please enter a valid email address" }),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$/, {
      message: "Password must contain at least one uppercase letter, one lowercase letter, and one number"
    })
});

type ProvideCredentialsStepFormValues = z.infer<typeof provideCredentialsStepFormSchema>;

function useProvideCredentialsStepForm(initialValues?: ProvideCredentialsStepFormValues) {
  const defaultValues: ProvideCredentialsStepFormValues = initialValues || {
    email: "",
    password: ""
  };

  return useForm<ProvideCredentialsStepFormValues>({
    resolver: zodResolver(provideCredentialsStepFormSchema),
    defaultValues,
    mode: "onSubmit",
    reValidateMode: "onBlur"
  });
}

export { type ProvideCredentialsStepFormValues, useProvideCredentialsStepForm };
