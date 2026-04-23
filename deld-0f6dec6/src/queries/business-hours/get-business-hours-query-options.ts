import { queryOptions } from "@tanstack/react-query";
import axios from "axios";
import type { BusinessHours } from "@/models/business-hours/business-hours";

type GetBusinessHoursResponse = {
  success: true;
  data: {
    businessHours: BusinessHours;
  };
};

function getBusinessHoursQueryOptions() {
  return queryOptions({
    queryKey: ["businessHours"],
    async queryFn(): Promise<BusinessHours | null> {
      try {
        const response = await axios.get<GetBusinessHoursResponse>("/api/business-accounts/business-hours");
        return response.data.data.businessHours;
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
          return null;
        }
        throw error;
      }
    }
  });
}

export { getBusinessHoursQueryOptions };
