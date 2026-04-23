import { mutationOptions } from "@tanstack/react-query";
import axios from "axios";
import type { BusinessHours, BusinessHoursData } from "@/models/business-hours/business-hours";

type CreateBusinessHoursInput = {
  hours: BusinessHoursData;
};

type CreateBusinessHoursResponse = {
  success: true;
  data: {
    businessHours: BusinessHours;
  };
};

function createBusinessHoursMutationOptions() {
  return mutationOptions({
    async mutationFn(input: CreateBusinessHoursInput): Promise<BusinessHours> {
      const response = await axios.post<CreateBusinessHoursResponse>("/api/business-accounts/business-hours", {
        hours: input.hours
      });

      return response.data.data.businessHours;
    }
  });
}

export { type CreateBusinessHoursInput, createBusinessHoursMutationOptions };
