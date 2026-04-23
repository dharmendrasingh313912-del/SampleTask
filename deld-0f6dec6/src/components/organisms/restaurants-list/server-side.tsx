import "server-only";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient } from "@/config/tanstack-query/get-query-client";
import type { SearchParams } from "@/features/restaurants/search-params/server";
import { restaurantsQueryOptions } from "@/queries/restaurants/search/server-side";
import { ClientSideRestaurantsList } from "./client-side";

type ServerSideRestaurantsListProps = {
  searchParams: SearchParams;
};

async function ServerSideRestaurantsList(props: ServerSideRestaurantsListProps) {
  const { searchParams } = props;
  const queryClient = getQueryClient();
  await queryClient.prefetchQuery(restaurantsQueryOptions(searchParams));

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ClientSideRestaurantsList />
    </HydrationBoundary>
  );
}

export { ServerSideRestaurantsList, type ServerSideRestaurantsListProps };
