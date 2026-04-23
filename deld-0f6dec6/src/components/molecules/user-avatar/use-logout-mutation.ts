import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { useUser } from "@/contexts/user-context";
import { logoutMutationOptions } from "@/mutations/auth/logout-mutation-options";

function useLogoutMutation() {
  const router = useRouter();
  const userContext = useUser();

  return useMutation({
    ...logoutMutationOptions(),
    onSuccess() {
      if (userContext.logged) {
        userContext.logout();
      }
      toast("Until next time! 👋");
      router.refresh();
    },
    onError(error) {
      console.error("Failed to logout:", error);
      toast.error("Failed to logout. Please try again.");
    }
  });
}

export { useLogoutMutation };
