import { mutationOptions } from "@tanstack/react-query";
import axios from "axios";

type RemoveCollectionInput = {
  collectionId: string;
};

type RemoveCollectionResponse = {
  success: true;
};

function removeCollectionMutationOptions() {
  return mutationOptions({
    async mutationFn(input: RemoveCollectionInput): Promise<void> {
      await axios.delete<RemoveCollectionResponse>(`/api/collections/${input.collectionId}`);
    }
  });
}

export { type RemoveCollectionInput, removeCollectionMutationOptions };
