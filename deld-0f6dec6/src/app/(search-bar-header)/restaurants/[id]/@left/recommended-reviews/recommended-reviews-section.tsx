import { getCookie } from "cookies-next/server";
import { cookies } from "next/headers";
import { type CSSProperties, Suspense } from "react";
import { ReviewRestaurantWidget } from "@/components/molecules/review-restaurant-widget/review-restaurant-widget";
import { SelectRatingFallback } from "@/components/molecules/review-restaurant-widget/select-rating/select-rating-fallback";
import { SelectRatingGuest } from "@/components/molecules/review-restaurant-widget/select-rating/select-rating-guest";
import { ServerSideSelectRating } from "@/components/molecules/review-restaurant-widget/select-rating/server-side";
import { UserInfo } from "@/components/molecules/review-restaurant-widget/user-info/user-info";
import { UserInfoFallback } from "@/components/molecules/review-restaurant-widget/user-info/user-info-fallback";
import { HEADER_HEIGHT } from "@/config/ui/header";
import { checkSession } from "@/services/auth/check-session";
import { OverallRating } from "./overall-rating/overall-rating";
import { ReviewsAlert } from "./reviews-alert";

type RecommendedReviewsSectionProps = {
  restaurantId: string;
  restaurantName: string;
  rating: number;
  reviewsCount: number;
};

export async function RecommendedReviewsSection({
  restaurantId,
  restaurantName,
  rating,
  reviewsCount
}: RecommendedReviewsSectionProps) {
  const isAlertClosed = (await getCookie("reviews-alert-closed", { cookies })) === "true";
  const user = await checkSession.cached();

  return (
    <section
      id="recommended-reviews"
      className="my-8 flex scroll-mt-[calc(var(--header-height)+32px)] flex-col"
      style={
        {
          "--header-height": `${HEADER_HEIGHT}px`
        } as CSSProperties
      }
      data-testid="recommended-reviews-section"
    >
      <h2 className="font-secondary mb-6 text-xl font-bold">Recommended Reviews</h2>

      <ReviewsAlert initialValue={isAlertClosed} />

      <ReviewRestaurantWidget className="mb-10">
        {user ?
          <UserInfo
            avatarImg={user.avatar}
            userName={user.username}
            location={`${user.location.city}, ${user.location.state}`}
            reviewsCount={user.reviewCount}
            photosCount={0}
          />
        : <UserInfoFallback />}
        {user ?
          <Suspense fallback={<SelectRatingFallback />}>
            <ServerSideSelectRating restaurantId={restaurantId} restaurantName={restaurantName} userId={user.id} />
          </Suspense>
        : <SelectRatingGuest restaurantName={restaurantName} />}
      </ReviewRestaurantWidget>

      <OverallRating rating={rating} reviewsCount={reviewsCount} restaurantId={restaurantId} />
    </section>
  );
}
