import { queryOptions } from "@tanstack/react-query";
import axios from "axios";
import type { Collection } from "@/models/collections/collection";
import { userCollectionsQueryKey } from "./query-key";

type QueryUserCollectionsResponse = {
  success: true;
  data: {
    collections: Collection[];
  };
};

function userCollectionsQueryOptions() {
  return queryOptions({
    queryKey: userCollectionsQueryKey(),
    async queryFn(): Promise<QueryUserCollectionsResponse["data"]["collections"]> {
      const response = await axios.get<QueryUserCollectionsResponse>("/api/collections");

      return response.data.data.collections;
    }
  });
}

export { type QueryUserCollectionsResponse, userCollectionsQueryOptions };
