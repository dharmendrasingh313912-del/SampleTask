import { mutationOptions } from "@tanstack/react-query";
import axios from "axios";
import type { BusinessHoursData } from "@/models/business-hours/business-hours";

type UpdateBusinessHoursInput = {
  hours: BusinessHoursData;
};

type UpdateBusinessHoursResponse = {
  success: true;
};

function updateBusinessHoursMutationOptions() {
  return mutationOptions({
    async mutationFn(input: UpdateBusinessHoursInput): Promise<void> {
      await axios.put<UpdateBusinessHoursResponse>("/api/business-accounts/business-hours", {
        hours: input.hours
      });
    }
  });
}

export { type UpdateBusinessHoursInput, updateBusinessHoursMutationOptions };
