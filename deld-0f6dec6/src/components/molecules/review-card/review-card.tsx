import type { ComponentProps } from "react";
import type { Review } from "@/models/reviews/review";
import { cn } from "@/utils/shadcn/cn";
import { ReviewAuthorInfo } from "./review-author-info/review-author-info";
import { ReviewPhotos } from "./review-photos/review-photos";
import { ReviewStars } from "./review-stars/review-stars";
import { ReviewText } from "./review-text/review-text";

type ReviewCardProps = ComponentProps<"div"> & {
  review: Review;
};

function ReviewCard(props: ReviewCardProps) {
  const { review, className, ...rest } = props;

  const displayName = `${review.user.firstName} ${review.user.lastName.charAt(0)}.`;

  return (
    <div className={cn("flex flex-col", className)} {...rest}>
      <ReviewAuthorInfo
        name={displayName}
        avatarUrl={review.user.avatar}
        location={review.user.location}
        reviewCount={review.user.reviewCount}
        className="mb-6"
        data-testid="review-card"
      />
      <ReviewStars rating={review.rating} date={new Date(review.date)} className="mb-3" />
      <ReviewText text={review.text} />
      {review.photos.length > 0 && <ReviewPhotos photos={review.photos} className="mt-6" />}
    </div>
  );
}

export { ReviewCard, type ReviewCardProps };
