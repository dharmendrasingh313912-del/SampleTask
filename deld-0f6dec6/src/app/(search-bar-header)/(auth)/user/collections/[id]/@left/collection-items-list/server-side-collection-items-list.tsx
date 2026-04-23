import "server-only";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import assert from "assert";
import { getQueryClient } from "@/config/tanstack-query/get-query-client";
import type { CollectionItemWithRestaurant } from "@/models/collections/collection-item-with-restaurant";
import { collectionRestaurantsQueryOptions } from "@/queries/collections/collection-restaurants/server-side";
import { userCollectionsQueryOptions } from "@/queries/collections/user-collections/server-side";
import { restaurantQueryKey } from "@/queries/restaurants/details/query-key";
import { getCurrentUserId } from "@/utils/auth/get-current-user-id";
import { ClientSideCollectionItemsList } from "./client-side-collection-items-list";

type ServerSideCollectionItemsListProps = {
  collectionId: string;
};

async function ServerSideCollectionItemsList({ collectionId }: ServerSideCollectionItemsListProps) {
  const queryClient = getQueryClient();
  const userId: string | null = await getCurrentUserId();
  assert.ok(userId, "User not authenticated");

  const collectionItemsWithRestaurants = await queryClient.fetchQuery(
    collectionRestaurantsQueryOptions({ collectionId })
  );

  collectionItemsWithRestaurants.forEach((item: CollectionItemWithRestaurant) => {
    queryClient.setQueryData(restaurantQueryKey(item.restaurant.id), item.restaurant);
  });

  await queryClient.prefetchQuery(userCollectionsQueryOptions({ userId }));

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ClientSideCollectionItemsList collectionId={collectionId} />
    </HydrationBoundary>
  );
}

export { ServerSideCollectionItemsList, type ServerSideCollectionItemsListProps };
