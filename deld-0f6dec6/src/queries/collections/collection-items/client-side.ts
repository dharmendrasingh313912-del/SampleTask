import { queryOptions } from "@tanstack/react-query";
import axios from "axios";
import type { CollectionItem } from "@/models/collections/collection-item";
import { collectionItemsQueryKey } from "./query-key";

type QueryCollectionItemsResponse = {
  success: true;
  data: CollectionItem[];
};

type CollectionItemsQueryOptionsParams = {
  collectionId: string;
};

function collectionItemsQueryOptions(params: CollectionItemsQueryOptionsParams) {
  return queryOptions({
    queryKey: collectionItemsQueryKey(params.collectionId),
    async queryFn(): Promise<QueryCollectionItemsResponse["data"]> {
      const response = await axios.get<QueryCollectionItemsResponse>(`/api/collections/${params.collectionId}/items`);

      return response.data.data;
    }
  });
}

export { collectionItemsQueryOptions, type QueryCollectionItemsResponse };
