import "server-only";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient } from "@/config/tanstack-query/get-query-client";
import { reviewsQueryOptions } from "@/queries/reviews/search/server-side";
import { ClientSideReviewsListSection } from "./client-side-reviews-list-section";

type ServerSideReviewsListSectionProps = {
  restaurantId: string;
};

async function ServerSideReviewsListSection(props: ServerSideReviewsListSectionProps) {
  const { restaurantId } = props;
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery(reviewsQueryOptions({ restaurantId, page: 1 }));

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ClientSideReviewsListSection restaurantId={restaurantId} />
    </HydrationBoundary>
  );
}

export { ServerSideReviewsListSection, type ServerSideReviewsListSectionProps };
