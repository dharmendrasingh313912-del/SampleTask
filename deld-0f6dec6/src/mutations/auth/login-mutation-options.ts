import { mutationOptions } from "@tanstack/react-query";
import axios, { isAxiosError } from "axios";
import { InvalidCredentialsException } from "@/exceptions/invalid-credentials-exception";
import type { User } from "@/models/users/user";

type LoginBody = {
  email: string;
  password: string;
};

type LoginResponse = {
  success: true;
  data: {
    user: User;
  };
};

function loginMutationOptions() {
  return mutationOptions({
    async mutationFn(credentials: LoginBody): Promise<User> {
      try {
        const response = await axios.post<LoginResponse>("/api/auth/login", credentials);
        return response.data.data.user;
      } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
          const message = error.response.data?.message;
          if (message === "Invalid email or password") {
            throw new InvalidCredentialsException({ credentials });
          }
        }
        throw error;
      }
    }
  });
}

export { type LoginBody, loginMutationOptions };
