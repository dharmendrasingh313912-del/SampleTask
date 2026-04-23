import "server-only";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import assert from "assert";
import { getQueryClient } from "@/config/tanstack-query/get-query-client";
import { userReviewsQueryOptions } from "@/queries/reviews/user-search/server-side";
import { getCurrentUserId } from "@/utils/auth/get-current-user-id";
import { ClientSideReviewsList } from "./client-side-reviews-list";

async function ServerSideReviewsList() {
  const userId = await getCurrentUserId();
  assert(userId, "User not authenticated");

  const queryClient = getQueryClient();
  await queryClient.prefetchQuery(userReviewsQueryOptions({ userId, page: 1 }));

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ClientSideReviewsList />
    </HydrationBoundary>
  );
}

export { ServerSideReviewsList };
