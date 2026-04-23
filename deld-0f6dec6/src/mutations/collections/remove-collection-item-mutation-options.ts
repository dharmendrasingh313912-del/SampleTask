import { mutationOptions } from "@tanstack/react-query";
import axios from "axios";

type RemoveCollectionItemsInput = {
  collectionId: string;
  restaurantIds: string[];
};

type RemoveCollectionItemsResponse = {
  success: true;
};

function removeCollectionItemsMutationOptions() {
  return mutationOptions({
    async mutationFn(input: RemoveCollectionItemsInput): Promise<void> {
      await axios.delete<RemoveCollectionItemsResponse>(`/api/collections/${input.collectionId}/items`, {
        data: {
          restaurantIds: input.restaurantIds
        }
      });
    }
  });
}

export { type RemoveCollectionItemsInput, removeCollectionItemsMutationOptions };
