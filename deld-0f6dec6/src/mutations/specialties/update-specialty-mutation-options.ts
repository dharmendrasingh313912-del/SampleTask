import { mutationOptions } from "@tanstack/react-query";
import axios from "axios";

type UpdateSpecialtyInput = {
  description: string;
};

type UpdateSpecialtyResponse = {
  success: true;
};

function updateSpecialtyMutationOptions() {
  return mutationOptions({
    async mutationFn(input: UpdateSpecialtyInput): Promise<void> {
      await axios.put<UpdateSpecialtyResponse>("/api/business-accounts/specialties", {
        description: input.description
      });
    }
  });
}

export { type UpdateSpecialtyInput, updateSpecialtyMutationOptions };
