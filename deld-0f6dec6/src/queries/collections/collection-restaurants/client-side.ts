import { queryOptions } from "@tanstack/react-query";
import axios from "axios";
import type { CollectionItemWithRestaurant } from "@/models/collections/collection-item-with-restaurant";
import { collectionRestaurantsQueryKey } from "./query-key";

type QueryCollectionRestaurantsResponse = {
  success: true;
  data: {
    items: CollectionItemWithRestaurant[];
  };
};

type CollectionRestaurantsQueryOptionsParams = {
  collectionId: string;
};

function collectionRestaurantsQueryOptions(params: CollectionRestaurantsQueryOptionsParams) {
  return queryOptions({
    queryKey: collectionRestaurantsQueryKey(params.collectionId),
    async queryFn(): Promise<QueryCollectionRestaurantsResponse["data"]["items"]> {
      const response = await axios.get<QueryCollectionRestaurantsResponse>(
        `/api/collections/${params.collectionId}/restaurants`
      );

      return response.data.data.items;
    }
  });
}

export { collectionRestaurantsQueryOptions, type QueryCollectionRestaurantsResponse };
