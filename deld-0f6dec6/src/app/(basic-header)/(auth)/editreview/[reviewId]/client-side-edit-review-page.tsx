"use client";

import { useMutation } from "@tanstack/react-query";
import assert from "assert";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-hot-toast";
import type { WriteReviewFormData } from "@/components/organisms/write-review-form/use-write-review-form";
import { WriteReviewForm } from "@/components/organisms/write-review-form/write-review-form";
import { useUser } from "@/contexts/user-context";
import type { Review } from "@/models/reviews/review";
import { editReviewMutationOptions } from "@/mutations/reviews/edit-review-mutation-options";

type ClientSideEditReviewPageProps = {
  restaurantId: string;
  review: Review;
};

function ClientSideEditReviewPage({ restaurantId, review }: ClientSideEditReviewPageProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const userContext = useUser();
  const { mutate: editReview } = useMutation(editReviewMutationOptions());

  assert(userContext.logged, "User must be logged in to access this page");

  const ratingParam = searchParams.get("rating");
  const initialRating = ratingParam ? parseInt(ratingParam, 10) : undefined;

  const handleSubmit = (data: WriteReviewFormData) => {
    editReview(
      {
        reviewId: review.id,
        rating: data.rating,
        reviewText: data.reviewText,
        photos: data.photos
      },
      {
        onSuccess: () => {
          toast.success("Review updated successfully!");
          router.push(`/restaurants/${restaurantId}#recommended-reviews`);
        },
        onError: (error) => {
          toast.error("Failed to update review. Please try again.");
          console.error("Edit review error:", error);
        }
      }
    );
  };

  return <WriteReviewForm onSubmit={handleSubmit} initialRating={initialRating} review={review} />;
}

export { ClientSideEditReviewPage };
