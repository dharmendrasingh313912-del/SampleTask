import { queryOptions } from "@tanstack/react-query";
import axios from "axios";
import type { Specialty } from "@/models/specialties/specialty";

type GetSpecialtyResponse = {
  success: true;
  data: {
    specialty: Specialty;
  };
};

function getSpecialtyQueryOptions() {
  return queryOptions({
    queryKey: ["specialty"],
    async queryFn(): Promise<Specialty | null> {
      try {
        const response = await axios.get<GetSpecialtyResponse>("/api/business-accounts/specialties");
        return response.data.data.specialty;
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
          return null;
        }
        throw error;
      }
    }
  });
}

export { getSpecialtyQueryOptions };
