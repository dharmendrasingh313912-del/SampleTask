import { mutationOptions } from "@tanstack/react-query";
import axios from "axios";
import type { ChangePasswordSchema } from "@/validation/change-password-schema";

type ChangePasswordResponse = {
  success: true;
};

function changePasswordMutationOptions() {
  return mutationOptions({
    async mutationFn(input: ChangePasswordSchema): Promise<void> {
      await axios.put<ChangePasswordResponse>("/api/business-accounts/change-password", {
        currentPassword: input.currentPassword,
        newPassword: input.newPassword,
        confirmPassword: input.confirmPassword
      });
    }
  });
}

export { changePasswordMutationOptions };
