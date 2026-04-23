import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { type ChangePasswordSchema, changePasswordSchema } from "@/validation/change-password-schema";

type ChangePasswordFormValues = ChangePasswordSchema;

function useChangePasswordForm() {
  return useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    },
    mode: "onSubmit"
  });
}

export { type ChangePasswordFormValues, useChangePasswordForm };
