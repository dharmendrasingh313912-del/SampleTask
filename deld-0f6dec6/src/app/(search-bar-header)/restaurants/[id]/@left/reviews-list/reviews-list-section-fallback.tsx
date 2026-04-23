import { ReviewCardFallback } from "@/components/molecules/review-card/review-card-fallback";
import { ReviewsListPaginationFallback } from "./reviews-list-pagination-fallback";

function ReviewsListSectionFallback() {
  return (
    <div className="mb-8 flex flex-col gap-10" data-testid="reviews-list-loading">
      <ReviewCardFallback />
      <ReviewCardFallback />
      <ReviewCardFallback />
      <ReviewsListPaginationFallback />
    </div>
  );
}

export { ReviewsListSectionFallback };
