import { mutationOptions } from "@tanstack/react-query";
import axios from "axios";
import type { User } from "@/models/users/user";

type CreateUserInput = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

type CreateUserResponse = {
  success: true;
  data: { user: User };
};

function createUserMutationOptions() {
  return mutationOptions({
    async mutationFn(input: CreateUserInput): Promise<User> {
      const response = await axios.post<CreateUserResponse>("/api/users", input);
      return response.data.data.user;
    }
  });
}

export { type CreateUserInput, createUserMutationOptions };
