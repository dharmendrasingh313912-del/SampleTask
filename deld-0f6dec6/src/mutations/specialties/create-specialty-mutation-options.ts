import { mutationOptions } from "@tanstack/react-query";
import axios from "axios";
import type { Specialty } from "@/models/specialties/specialty";

type CreateSpecialtyInput = {
  description: string;
};

type CreateSpecialtyResponse = {
  success: true;
  data: {
    specialty: Specialty;
  };
};

function createSpecialtyMutationOptions() {
  return mutationOptions({
    async mutationFn(input: CreateSpecialtyInput): Promise<Specialty> {
      const response = await axios.post<CreateSpecialtyResponse>("/api/business-accounts/specialties", {
        description: input.description
      });

      return response.data.data.specialty;
    }
  });
}

export { type CreateSpecialtyInput, createSpecialtyMutationOptions };
