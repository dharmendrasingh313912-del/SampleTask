import "server-only";
import { queryOptions } from "@tanstack/react-query";
import assert from "assert";
import type { CollectionItemWithRestaurant } from "@/models/collections/collection-item-with-restaurant";
import { findCollectionById } from "@/services/collections/collections/find-collection-by-id";
import { findRestaurant } from "@/services/restaurants/find-restaurant";
import { collectionRestaurantsQueryKey } from "./query-key";

type CollectionRestaurantsQueryOptionsParams = {
  collectionId: string;
};

function collectionRestaurantsQueryOptions(params: CollectionRestaurantsQueryOptionsParams) {
  return queryOptions({
    queryKey: collectionRestaurantsQueryKey(params.collectionId),
    async queryFn(): Promise<CollectionItemWithRestaurant[]> {
      const collection = await findCollectionById.cached(params.collectionId);

      if (!collection) {
        return [];
      }

      return await Promise.all(
        collection.items.map(async (item) => {
          const restaurant = await findRestaurant.cached(item.restaurantId);
          assert.ok(restaurant, `Restaurant not found: ${item.restaurantId}`);

          return {
            ...item,
            restaurant
          };
        })
      );
    }
  });
}

export { collectionRestaurantsQueryOptions, type CollectionRestaurantsQueryOptionsParams };
