import { checkSession } from "@/services/auth/check-session";
import { findReviewByRestaurant } from "@/services/reviews/find-review-by-restaurant";
import { ClientSideReviewActionButton } from "./client-side";
import { GuestReviewActionButton } from "./guest";

type ServerSideReviewActionButtonProps = {
  restaurantId: string;
};

export async function ServerSideReviewActionButton({ restaurantId }: ServerSideReviewActionButtonProps) {
  const currentUser = await checkSession.cached();

  if (!currentUser) {
    return <GuestReviewActionButton />;
  }

  const review = await findReviewByRestaurant.cached(restaurantId, currentUser.id);

  return <ClientSideReviewActionButton restaurantId={restaurantId} reviewId={review?.id ?? null} />;
}
