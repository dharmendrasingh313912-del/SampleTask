"use client";

import { useMutation } from "@tanstack/react-query";
import assert from "assert";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-hot-toast";
import type { WriteReviewFormData } from "@/components/organisms/write-review-form/use-write-review-form";
import { WriteReviewForm } from "@/components/organisms/write-review-form/write-review-form";
import { useUser } from "@/contexts/user-context";
import { createReviewMutationOptions } from "@/mutations/reviews/create-review-mutation-options";

type ClientSideAddReviewPageProps = {
  restaurantId: string;
};

function ClientSideAddReviewPage({ restaurantId }: ClientSideAddReviewPageProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const userContext = useUser();
  const { mutate: createReview } = useMutation(createReviewMutationOptions());

  assert(userContext.logged, "User must be logged in to access this page");

  const { user } = userContext;

  const ratingParam = searchParams.get("rating");
  const initialRating = ratingParam ? parseInt(ratingParam, 10) : undefined;

  const handleSubmit = (data: WriteReviewFormData) => {
    createReview(
      {
        restaurantId,
        userId: user.id,
        username: user.username,
        rating: data.rating,
        reviewText: data.reviewText,
        photos: data.photos
      },
      {
        onSuccess: () => {
          toast.success("Review posted successfully!");
          router.push(`/restaurants/${restaurantId}#recommended-reviews`);
        },
        onError: (error) => {
          toast.error("Failed to post review. Please try again.");
          console.error("Create review error:", error);
        }
      }
    );
  };

  return <WriteReviewForm onSubmit={handleSubmit} initialRating={initialRating} />;
}

export { ClientSideAddReviewPage };
