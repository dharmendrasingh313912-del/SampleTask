import { queryOptions } from "@tanstack/react-query";
import axios from "axios";
import type { BusinessPhotos } from "@/models/business-photos/business-photos";

type GetBusinessPhotosResponse = {
  success: true;
  data: {
    businessPhotos: BusinessPhotos;
  };
};

function getBusinessPhotosQueryOptions() {
  return queryOptions({
    queryKey: ["businessPhotos"],
    async queryFn(): Promise<BusinessPhotos | null> {
      try {
        const response = await axios.get<GetBusinessPhotosResponse>("/api/business-accounts/photos");
        return response.data.data.businessPhotos;
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
          return null;
        }
        throw error;
      }
    }
  });
}

export { getBusinessPhotosQueryOptions };
