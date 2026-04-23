import NextLink from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Divider } from "@/components/atoms/divider/divider";
import { RestaurantInfoFallback } from "@/components/molecules/restaurant-info/restaurant-info-fallback";
import { ServerSideRestaurantInfo } from "@/components/molecules/restaurant-info/server-side-restaurant-info";
import { findReviewById } from "@/services/reviews/find-review-by-id";
import { ClientSideEditReviewPage } from "./client-side-edit-review-page";

type EditReviewPageProps = {
  params: Promise<{ reviewId: string }>;
};

export default async function EditReviewPage(props: EditReviewPageProps) {
  const { reviewId } = await props.params;

  const review = await findReviewById.cached(reviewId);

  if (!review) {
    notFound();
  }

  return (
    <div className="flex justify-center p-8">
      <div className="flex w-[625px] flex-col gap-6">
        <Suspense fallback={<RestaurantInfoFallback />}>
          <NextLink href={`/restaurants/${review.restaurantId}`}>
            <ServerSideRestaurantInfo restaurantId={review.restaurantId} location />
          </NextLink>
        </Suspense>
        <Divider />
        <ClientSideEditReviewPage restaurantId={review.restaurantId} review={review} />
      </div>
    </div>
  );
}
