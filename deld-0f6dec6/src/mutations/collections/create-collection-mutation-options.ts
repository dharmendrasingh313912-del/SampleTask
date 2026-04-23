import { mutationOptions } from "@tanstack/react-query";
import axios, { isAxiosError } from "axios";
import { DuplicateCollectionNameException } from "@/exceptions/duplicate-collection-name-exception";
import type { Collection } from "@/models/collections/collection";

type CreateCollectionInput = {
  name: string;
  restaurantIds?: string[];
};

type CreateCollectionResponse = {
  success: true;
  data: Collection;
};

function createCollectionMutationOptions() {
  return mutationOptions({
    async mutationFn(input: CreateCollectionInput): Promise<Collection> {
      try {
        const response = await axios.post<CreateCollectionResponse>("/api/collections", {
          name: input.name,
          restaurantIds: input.restaurantIds
        });

        return response.data.data;
      } catch (error) {
        // Handle duplicate collection name error
        if (isAxiosError(error) && error.response?.status === 422) {
          const details = error.response.data?.details;
          if (details?.code === "DUPLICATE_NAME") {
            throw new DuplicateCollectionNameException({ collectionName: input.name });
          }
        }
        throw error;
      }
    }
  });
}

export { type CreateCollectionInput, createCollectionMutationOptions };
