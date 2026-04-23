import { mutationOptions } from "@tanstack/react-query";
import axios from "axios";
import type { CollectionItem } from "@/models/collections/collection-item";

type AddCollectionItemsInput = {
  collectionId: string;
  restaurantIds: string[];
};

type AddCollectionItemsResponse = {
  success: true;
  data: CollectionItem[];
};

function addCollectionItemsMutationOptions() {
  return mutationOptions({
    async mutationFn(input: AddCollectionItemsInput): Promise<CollectionItem[]> {
      const response = await axios.post<AddCollectionItemsResponse>(`/api/collections/${input.collectionId}/items`, {
        restaurantIds: input.restaurantIds
      });

      return response.data.data;
    }
  });
}

export { type AddCollectionItemsInput, addCollectionItemsMutationOptions };
