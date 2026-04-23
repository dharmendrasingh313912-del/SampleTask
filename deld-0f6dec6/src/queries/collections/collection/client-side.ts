import { queryOptions } from "@tanstack/react-query";
import axios from "axios";
import type { Collection } from "@/models/collections/collection";
import { collectionQueryKey } from "./query-key";

type QueryCollectionResponse = {
  success: true;
  data: Collection | null;
};

type CollectionQueryOptionsParams = {
  collectionId: string;
};

function collectionQueryOptions(params: CollectionQueryOptionsParams) {
  return queryOptions({
    queryKey: collectionQueryKey(params.collectionId),
    async queryFn(): Promise<Collection | null> {
      const response = await axios.get<QueryCollectionResponse>(`/api/collections/${params.collectionId}`);
      return response.data.data;
    }
  });
}

export { collectionQueryOptions };
