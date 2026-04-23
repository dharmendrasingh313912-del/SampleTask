import { mutationOptions } from "@tanstack/react-query";
import axios from "axios";
import type { UpdateBasicInfoSchema } from "@/validation/basic-info-schema";

type UpdateBasicInfoResponse = {
  success: true;
};

function updateBasicInfoMutationOptions() {
  return mutationOptions({
    async mutationFn(input: UpdateBasicInfoSchema): Promise<void> {
      await axios.put<UpdateBasicInfoResponse>("/api/business-accounts/basic-info", {
        businessName: input.businessName,
        phone: input.phone,
        website: input.website,
        menuLink: input.menuLink
      });
    }
  });
}

export { updateBasicInfoMutationOptions };
