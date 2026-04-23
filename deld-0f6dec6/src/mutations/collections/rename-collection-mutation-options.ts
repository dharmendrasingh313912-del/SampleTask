import { mutationOptions } from "@tanstack/react-query";
import axios from "axios";

type RenameCollectionInput = {
  collectionId: string;
  name: string;
};

type RenameCollectionResponse = {
  success: true;
};

function renameCollectionMutationOptions() {
  return mutationOptions({
    async mutationFn(input: RenameCollectionInput): Promise<void> {
      await axios.patch<RenameCollectionResponse>(`/api/collections/${input.collectionId}`, {
        name: input.name
      });
    }
  });
}

export { type RenameCollectionInput, renameCollectionMutationOptions };
