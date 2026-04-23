import "server-only";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import assert from "assert";
import { getQueryClient } from "@/config/tanstack-query/get-query-client";
import { userCollectionsQueryOptions } from "@/queries/collections/user-collections/server-side";
import { getCurrentUserId } from "@/utils/auth/get-current-user-id";
import { ClientSideCollectionsGrid } from "./client-side-collections-grid";

async function ServerSideCollectionsGrid() {
  const userId = await getCurrentUserId();
  assert(userId, "User not authenticated");

  const queryClient = getQueryClient();
  await queryClient.prefetchQuery(userCollectionsQueryOptions({ userId }));

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ClientSideCollectionsGrid />
    </HydrationBoundary>
  );
}

export { ServerSideCollectionsGrid };
