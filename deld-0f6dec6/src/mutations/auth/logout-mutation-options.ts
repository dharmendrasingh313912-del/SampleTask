import { mutationOptions } from "@tanstack/react-query";
import axios from "axios";

function logoutMutationOptions() {
  return mutationOptions({
    async mutationFn(): Promise<void> {
      await axios.post("/api/auth/logout");
    }
  });
}

export { logoutMutationOptions };
