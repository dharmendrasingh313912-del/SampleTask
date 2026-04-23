import "server-only";
import { queryOptions } from "@tanstack/react-query";
import { findCollectionById } from "@/services/collections/collections/find-collection-by-id";
import { collectionItemsQueryKey } from "./query-key";

type CollectionItemsQueryOptionsParams = {
  collectionId: string;
};

function collectionItemsQueryOptions(params: CollectionItemsQueryOptionsParams) {
  return queryOptions({
    queryKey: collectionItemsQueryKey(params.collectionId),
    async queryFn() {
      const collection = await findCollectionById.cached(params.collectionId);
      return collection?.items ?? [];
    }
  });
}

export { collectionItemsQueryOptions, type CollectionItemsQueryOptionsParams };
