import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const emailStepFormSchema = z.object({
  email: z.email({ message: "Please enter a valid email address" })
});

type EmailStepFormValues = z.infer<typeof emailStepFormSchema>;

function useEmailStepForm(email?: string) {
  return useForm<EmailStepFormValues>({
    resolver: zodResolver(emailStepFormSchema),
    values: {
      email: email ?? ""
    },
    mode: "onTouched"
  });
}

export { type EmailStepFormValues, useEmailStepForm };
