import { RestaurantInfoFallback } from "../restaurant-info/restaurant-info-fallback";
import { ReviewPhotosFallback } from "../review-card/review-photos/review-photos-fallback";
import { ReviewStarsFallback } from "../review-card/review-stars/review-stars-fallback";
import { ReviewTextFallback } from "../review-card/review-text/review-text-fallback";

type MyReviewCardFallbackProps = {
  photosCount?: number;
};

function MyReviewCardFallback(props: MyReviewCardFallbackProps) {
  const { photosCount = 0 } = props;

  return (
    <div data-testid="my-review-card-fallback" className="flex flex-col">
      <RestaurantInfoFallback size="large" cuisine location className="mb-6" />
      <ReviewStarsFallback className="mb-3" />
      <ReviewTextFallback />
      <ReviewPhotosFallback count={photosCount} className="mt-6" />
    </div>
  );
}

export { MyReviewCardFallback, type MyReviewCardFallbackProps };
