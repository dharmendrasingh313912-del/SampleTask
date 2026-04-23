import { queryOptions } from "@tanstack/react-query";
import type { Collection } from "@/models/collections/collection";
import { findCollectionById } from "@/services/collections/collections/find-collection-by-id";
import { collectionQueryKey } from "./query-key";

type CollectionQueryOptionsParams = {
  collectionId: string;
};

function collectionQueryOptions(params: CollectionQueryOptionsParams) {
  return queryOptions({
    queryKey: collectionQueryKey(params.collectionId),
    async queryFn(): Promise<Collection | null> {
      return await findCollectionById.cached(params.collectionId);
    }
  });
}

export { collectionQueryOptions };
