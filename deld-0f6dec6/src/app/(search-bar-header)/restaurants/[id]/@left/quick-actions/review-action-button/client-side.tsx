import { Star } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/atoms/button/button";

type ClientSideReviewActionButtonProps = {
  restaurantId: string;
  reviewId: string | null;
};

function ClientSideReviewActionButton({ restaurantId, reviewId }: ClientSideReviewActionButtonProps) {
  const hasReview = reviewId !== null;
  const buttonText = hasReview ? "Edit your review" : "Write a review";
  const buttonHref = hasReview ? `/editreview/${reviewId}` : `/addreview/${restaurantId}`;

  return (
    <Button variant="primary" size="xl" asChild>
      <Link
        href={buttonHref}
        className="text-primary-foreground flex items-center gap-2 font-bold"
        data-testid={hasReview ? "edit-review-button" : "write-review-button"}
      >
        <Star className="size-6" />
        {buttonText}
      </Link>
    </Button>
  );
}

export { ClientSideReviewActionButton, type ClientSideReviewActionButtonProps };
