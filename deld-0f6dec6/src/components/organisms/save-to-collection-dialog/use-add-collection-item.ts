import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import assert from "assert";
import { toast } from "react-hot-toast";
import type { Collection } from "@/models/collections/collection";
import { addCollectionItemsMutationOptions } from "@/mutations/collections/add-collection-item-mutation-options";
import { collectionItemsQueryKey } from "@/queries/collections/collection-items/query-key";
import { collectionRestaurantsQueryKey } from "@/queries/collections/collection-restaurants/query-key";
import { userCollectionsQueryKey } from "@/queries/collections/user-collections/query-key";
import { restaurantQueryOptions } from "@/queries/restaurants/details/client-side";

function useAddCollectionItem(collection: Collection, restaurantId: string) {
  const queryClient = useQueryClient();
  const { data: restaurant } = useSuspenseQuery(restaurantQueryOptions(restaurantId));
  assert(restaurant, "Restaurant data must be present in cache");

  return useMutation({
    ...addCollectionItemsMutationOptions(),
    onSuccess(collectionItems) {
      const firstImageUrl =
        restaurant.photos?.general[0] || restaurant.photos?.food[0]?.url || restaurant.photos?.menu[0]?.url || null;

      queryClient.setQueryData(userCollectionsQueryKey(), (oldData: Collection[] | undefined) => {
        assert(oldData, "User collections data must be present in cache");

        return oldData.map((col) => {
          if (col.id === collection.id) {
            return {
              ...col,
              items: [...col.items, ...collectionItems],
              itemCount: col.itemCount + collectionItems.length,
              firstItemImageUrl: col.itemCount === 0 ? firstImageUrl : col.firstItemImageUrl
            };
          }
          return col;
        });
      });

      queryClient.invalidateQueries({ queryKey: collectionItemsQueryKey(collection.id) });
      queryClient.invalidateQueries({ queryKey: collectionRestaurantsQueryKey(collection.id) });
      toast.success(`Saved to "${collection.name}"`);
    },
    onError(error) {
      console.error("Failed to save to collection:", error);
      toast.error("Failed to save to collection. Please try again.");
    }
  });
}

export { useAddCollectionItem };
