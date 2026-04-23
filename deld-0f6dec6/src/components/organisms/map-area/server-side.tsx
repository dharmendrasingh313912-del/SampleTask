import "server-only";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient } from "@/config/tanstack-query/get-query-client";
import { restaurantMapMarkersQueryOptions } from "@/queries/restaurants/map-markers/server-side";
import { ClientSideMapArea } from "./client-side";

async function ServerSideMapArea() {
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery(restaurantMapMarkersQueryOptions());

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ClientSideMapArea />
    </HydrationBoundary>
  );
}

export { ServerSideMapArea };
