import { mutationOptions } from "@tanstack/react-query";
import axios from "axios";
import type { UpdateCategoriesSchema } from "@/validation/categories-schema";

type UpdateCategoriesResponse = {
  success: true;
};

function updateCategoriesMutationOptions() {
  return mutationOptions({
    async mutationFn(input: UpdateCategoriesSchema): Promise<void> {
      await axios.put<UpdateCategoriesResponse>("/api/business-accounts/categories", {
        categories: input.categories
      });
    }
  });
}

export { updateCategoriesMutationOptions };
