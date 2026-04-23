import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const logInFormSchema = z.object({
  email: z.email({ message: "Please enter a valid email address" }),
  password: z.string().min(1, "Password is required")
});

type LogInFormValues = z.infer<typeof logInFormSchema>;

const defaultValues: LogInFormValues = {
  email: "",
  password: ""
};

function useLogInForm() {
  return useForm<LogInFormValues>({
    resolver: zodResolver(logInFormSchema),
    defaultValues,
    mode: "onTouched"
  });
}

export { type LogInFormValues, useLogInForm };
