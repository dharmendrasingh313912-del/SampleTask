import { useMutation, useQueryClient } from "@tanstack/react-query";
import assert from "assert";
import { toast } from "react-hot-toast";
import type { Collection } from "@/models/collections/collection";
import { removeCollectionItemsMutationOptions } from "@/mutations/collections/remove-collection-item-mutation-options";
import { collectionItemsQueryKey } from "@/queries/collections/collection-items/query-key";
import { collectionRestaurantsQueryKey } from "@/queries/collections/collection-restaurants/query-key";
import { userCollectionsQueryKey } from "@/queries/collections/user-collections/query-key";
import { restaurantQueryOptions } from "@/queries/restaurants/details/client-side";

function useRemoveCollectionItem(collection: Collection, restaurantId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    ...removeCollectionItemsMutationOptions(),
    async onSuccess() {
      const updatedItems = collection.items.filter((item) => item.restaurantId !== restaurantId);
      const newItemCount = collection.itemCount - 1;

      let newFirstItemImageUrl: string | null = null;

      if (newItemCount > 0) {
        const newFirstItem = updatedItems[0];
        assert(newFirstItem, "First item must exist when item count > 0");

        const newFirstRestaurant = await queryClient.fetchQuery(restaurantQueryOptions(newFirstItem.restaurantId));

        if (newFirstRestaurant) {
          newFirstItemImageUrl =
            newFirstRestaurant.photos?.general[0] ||
            newFirstRestaurant.photos?.food[0]?.url ||
            newFirstRestaurant.photos?.menu[0]?.url ||
            null;
        }
      }

      queryClient.setQueryData(userCollectionsQueryKey(), (oldData: Collection[] | undefined) => {
        assert(oldData, "User collections data must be present in cache");

        return oldData.map((col) => {
          if (col.id === collection.id) {
            return {
              ...col,
              items: updatedItems,
              itemCount: newItemCount,
              firstItemImageUrl: newFirstItemImageUrl
            };
          }
          return col;
        });
      });

      queryClient.invalidateQueries({ queryKey: collectionItemsQueryKey(collection.id) });
      queryClient.invalidateQueries({ queryKey: collectionRestaurantsQueryKey(collection.id) });
      toast.success(`Removed from "${collection.name}"`);
    },
    onError(error) {
      console.error("Failed to remove from collection:", error);
      toast.error("Failed to remove from collection. Please try again.");
    }
  });
}

export { useRemoveCollectionItem };
