import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { nameValidation } from "@/utils/validation/name-validation";

const provideNameStepFormSchema = z.object({
  firstName: nameValidation,
  lastName: nameValidation
});

type ProvideNameStepFormValues = z.infer<typeof provideNameStepFormSchema>;

function useProvideNameStepForm(initialValues?: ProvideNameStepFormValues) {
  const defaultValues: ProvideNameStepFormValues = initialValues || {
    firstName: "",
    lastName: ""
  };

  return useForm<ProvideNameStepFormValues>({
    resolver: zodResolver(provideNameStepFormSchema),
    defaultValues,
    mode: "onSubmit",
    reValidateMode: "onBlur"
  });
}

export { type ProvideNameStepFormValues, useProvideNameStepForm };
