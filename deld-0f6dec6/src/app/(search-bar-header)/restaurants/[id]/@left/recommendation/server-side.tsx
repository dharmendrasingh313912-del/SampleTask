import "server-only";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient } from "@/config/tanstack-query/get-query-client";
import { checkSession } from "@/services/auth/check-session";
import { findReviewByRestaurant } from "@/services/reviews/find-review-by-restaurant";
import { ClientSideRecommendBusiness } from "./client-side";
import { GuestRecommendBusiness } from "./guest";

type ServerSideRecommendBusinessProps = {
  restaurantId: string;
};

async function ServerSideRecommendBusiness(props: ServerSideRecommendBusinessProps) {
  const { restaurantId } = props;
  const queryClient = getQueryClient();
  const currentUser = await checkSession.cached();

  if (!currentUser) {
    return <GuestRecommendBusiness />;
  }

  const review = await findReviewByRestaurant.cached(restaurantId, currentUser.id);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ClientSideRecommendBusiness restaurantId={restaurantId} reviewId={review?.id ?? null} />
    </HydrationBoundary>
  );
}

export { ServerSideRecommendBusiness, type ServerSideRecommendBusinessProps };
