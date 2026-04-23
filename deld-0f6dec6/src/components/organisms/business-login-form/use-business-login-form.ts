import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const businessLoginFormSchema = z.object({
  email: z.email({ message: "Please enter a valid email address" }),
  password: z.string().min(1, "Password is required")
});

type BusinessLoginFormValues = z.infer<typeof businessLoginFormSchema>;

const defaultValues: BusinessLoginFormValues = {
  email: "",
  password: ""
};

function useBusinessLoginForm() {
  return useForm<BusinessLoginFormValues>({
    resolver: zodResolver(businessLoginFormSchema),
    defaultValues,
    mode: "onSubmit"
  });
}

export { type BusinessLoginFormValues, useBusinessLoginForm };
