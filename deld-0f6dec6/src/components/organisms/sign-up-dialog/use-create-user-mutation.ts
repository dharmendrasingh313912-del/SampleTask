import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { useUser } from "@/contexts/user-context";
import { createUserMutationOptions } from "@/mutations/users/create-user-mutation-options";

function useCreateUserMutation() {
  const router = useRouter();
  const userContext = useUser();

  return useMutation({
    ...createUserMutationOptions(),
    onSuccess(user) {
      if (!userContext.logged) {
        userContext.login(user);
      }
      toast.success("Welcome to Deld!");
      router.refresh();
    },
    onError(error) {
      console.error("Failed to create user:", error);
      toast.error("Failed to create account. Please try again.");
    }
  });
}

export { useCreateUserMutation };
