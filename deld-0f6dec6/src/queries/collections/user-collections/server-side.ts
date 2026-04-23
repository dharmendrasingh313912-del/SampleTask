import "server-only";
import { queryOptions } from "@tanstack/react-query";
import { searchUserCollections } from "@/services/collections/collections/search-user-collections";
import { userCollectionsQueryKey } from "./query-key";

type UserCollectionsQueryOptionsParams = {
  userId: string;
};

function userCollectionsQueryOptions(params: UserCollectionsQueryOptionsParams) {
  return queryOptions({
    queryKey: userCollectionsQueryKey(),
    async queryFn() {
      return await searchUserCollections.cached(params.userId);
    }
  });
}

export { userCollectionsQueryOptions, type UserCollectionsQueryOptionsParams };
