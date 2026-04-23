import { ReviewAuthorInfoFallback } from "./review-author-info/review-author-info-fallback";
import { ReviewStarsFallback } from "./review-stars/review-stars-fallback";
import { ReviewTextFallback } from "./review-text/review-text-fallback";

function ReviewCardFallback() {
  return (
    <div className="flex flex-col" data-testid="review-card-skeleton">
      <ReviewAuthorInfoFallback />
      <ReviewStarsFallback />
      <ReviewTextFallback />
    </div>
  );
}

export { ReviewCardFallback };
