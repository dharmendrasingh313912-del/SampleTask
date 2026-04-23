import { useMutation, useQueryClient } from "@tanstack/react-query";
import assert from "assert";
import type { UseFormSetError } from "react-hook-form";
import { toast } from "react-hot-toast";
import { DuplicateCollectionNameException } from "@/exceptions/duplicate-collection-name-exception";
import type { Collection } from "@/models/collections/collection";
import { createCollectionMutationOptions } from "@/mutations/collections/create-collection-mutation-options";
import { userCollectionsQueryKey } from "@/queries/collections/user-collections/query-key";
import type { NewCollectionFormData } from "../use-new-collection-form";

type UseCreateEmptyCollectionOptions = {
  onSuccess: () => void;
  setError: UseFormSetError<NewCollectionFormData>;
};

function useCreateEmptyCollection({ onSuccess, setError }: UseCreateEmptyCollectionOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    ...createCollectionMutationOptions(),
    async onSuccess(newCollection) {
      queryClient.setQueryData(userCollectionsQueryKey(), (oldData: Collection[] | undefined) => {
        assert(oldData, "User collections data must be present in cache");
        return [
          ...oldData,
          {
            ...newCollection,
            firstItemImageUrl: null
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

export { useCreateEmptyCollection, type UseCreateEmptyCollectionOptions };
