import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import type { UseFormSetError } from "react-hook-form";
import { toast } from "react-hot-toast";
import { useUser } from "@/contexts/user-context";
import { InvalidCredentialsException } from "@/exceptions/invalid-credentials-exception";
import { loginMutationOptions } from "@/mutations/auth/login-mutation-options";
import type { LogInFormValues } from "./use-log-in-form";

type UseLogInMutationOptions = {
  setError: UseFormSetError<LogInFormValues>;
};

function useLogInMutation(options: UseLogInMutationOptions) {
  const { setError } = options;
  const router = useRouter();
  const userContext = useUser();

  return useMutation({
    ...loginMutationOptions(),
    onSuccess(user) {
      if (!userContext.logged) {
        userContext.login(user);
      }
      toast.success("Welcome back! 👋");
      router.refresh();
    },
    onError(error) {
      if (error instanceof InvalidCredentialsException) {
        setError("email", { message: "Invalid email or password" });
        setError("password", { message: "Invalid email or password" });
        return;
      }
      console.error("Failed to log in:", error);
      toast.error("Failed to log in. Please try again.");
    }
  });
}

export { useLogInMutation };
