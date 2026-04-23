import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import type { Collection } from "@/models/collections/collection";
import { renameCollectionMutationOptions } from "@/mutations/collections/rename-collection-mutation-options";
import { collectionQueryKey } from "@/queries/collections/collection/query-key";
import { userCollectionsQueryKey } from "@/queries/collections/user-collections/query-key";

type UseRenameCollectionParams = {
  onSuccess?: () => void;
};

function useRenameCollectionMutation({ onSuccess }: UseRenameCollectionParams = {}) {
  const queryClient = useQueryClient();

  return useMutation({
    ...renameCollectionMutationOptions(),
    onSuccess: async (_, variables) => {
      // Update the collection cache directly for immediate UI update
      queryClient.setQueryData(collectionQueryKey(variables.collectionId), (oldData: Collection | null | undefined) => {
        if (!oldData) return oldData;
        return {
          ...oldData,
          name: variables.name
        };
      });

      // Invalidate user collections to ensure data consistency
      await queryClient.invalidateQueries({ queryKey: userCollectionsQueryKey() });

      toast.success("Collection renamed successfully");
      onSuccess?.();
    },
    onError: () => {
      toast.error("Failed to rename collection");
    }
  });
}

export { useRenameCollectionMutation };
