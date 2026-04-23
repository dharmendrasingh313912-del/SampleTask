import { useMutation, useQueryClient } from "@tanstack/react-query";
import assert from "assert";
import type { UseFormSetError } from "react-hook-form";
import { toast } from "react-hot-toast";
import { DuplicateCollectionNameException } from "@/exceptions/duplicate-collection-name-exception";
import type { Collection } from "@/models/collections/collection";
import { createCollectionMutationOptions } from "@/mutations/collections/create-collection-mutation-options";
import { userCollectionsQueryKey } from "@/queries/collections/user-collections/query-key";
import { restaurantQueryOptions } from "@/queries/restaurants/details/client-side";
import type { NewCollectionFormData } from "../use-new-collection-form";

type UseCreatePopulatedCollectionOptions = {
  restaurantId: string;
  onSuccess: () => void;
  setError: UseFormSetError<NewCollectionFormData>;
};

function useCreatePopulatedCollection({ restaurantId, onSuccess, setError }: UseCreatePopulatedCollectionOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    ...createCollectionMutationOptions(),
    async onSuccess(newCollection) {
      const restaurant = await queryClient.fetchQuery(restaurantQueryOptions(restaurantId));
      const firstItemImageUrl =
        restaurant?.photos?.general[0] || restaurant?.photos?.food[0]?.url || restaurant?.photos?.menu[0]?.url || null;

      queryClient.setQueryData(userCollectionsQueryKey(), (oldData: Collection[] | undefined) => {
        assert(oldData, "User collections data must be present in cache");
        return [
          ...oldData,
          {
            ...newCollection,
            firstItemImageUrl
          }
        ];
      });
      toast.success(`Collection "${newCollection.name}" created successfully`);
      onSuccess();
    },
    onError(error) {
      // Handle duplicate name error
      if (error instanceof DuplicateCollectionNameException) {
        setError("name", {
          type: "manual",
          message: error.message
        });
        return;
      }

      // Log unexpected errors only
      console.error("Failed to create collection:", error);

      // Generic error toast for other errors
      toast.error("Failed to create collection. Please try again.");
    }
  });
}

export { useCreatePopulatedCollection, type UseCreatePopulatedCollectionOptions };
