"use client";
import { ReviewPhotos } from "@/components/molecules/review-card/review-photos/review-photos";
import { ReviewStars } from "@/components/molecules/review-card/review-stars/review-stars";
import { ReviewText } from "@/components/molecules/review-card/review-text/review-text";
import { ClientSideRestaurantInfo } from "../restaurant-info/client-side-restaurant-info";

type MyReviewCardProps = {
  restaurantId: string;
  rating: number;
  date: string;
  text: string;
  photos: string[];
};

export function MyReviewCard(props: MyReviewCardProps) {
  const { restaurantId, rating, date, text, photos } = props;

  return (
    <div data-testid="my-review-card" className="flex flex-col">
      <ClientSideRestaurantInfo restaurantId={restaurantId} className="mb-6" size="large" cuisine location />
      <ReviewStars rating={rating} date={new Date(date)} className="mb-3" />
      <ReviewText text={text} />
      {photos.length > 0 && <ReviewPhotos photos={photos} className="mt-6" />}
    </div>
  );
}
