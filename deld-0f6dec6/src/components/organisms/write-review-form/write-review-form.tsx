"use client";

import { useWatch } from "react-hook-form";
import type { Review } from "@/models/reviews/review";
import { AboutExperience } from "./about-experience/about-experience";
import { AttachPhotos } from "./attach-photos/attach-photos";
import { PostReviewButton } from "./post-review-button/post-review-button";
import { RateExperience } from "./rate-experience/rate-experience";
import type { WriteReviewFormData } from "./use-write-review-form";
import { useWriteReviewForm } from "./use-write-review-form";

type WriteReviewFormProps = {
  review?: Review | null;
  initialRating?: number;
  onSubmit: (data: WriteReviewFormData) => void;
};

function WriteReviewForm({ review, initialRating, onSubmit: onSubmitProp }: WriteReviewFormProps) {
  const { register, control, setValue, handleSubmit, formState } = useWriteReviewForm({ review, initialRating });

  const reviewText = useWatch({ control, name: "reviewText" });
  const photos = useWatch({ control, name: "photos" });
  const charCount = reviewText.length;

  const onSubmit = handleSubmit((data) => {
    onSubmitProp(data);
  });

  return (
    <form className="flex flex-col gap-6" onSubmit={onSubmit}>
      <RateExperience control={control} setValue={setValue} error={formState.errors.rating?.message} />
      <AboutExperience register={register} charCount={charCount} hasError={!!formState.errors.reviewText} />
      <AttachPhotos photos={photos} onPhotosChange={(newPhotos) => setValue("photos", newPhotos)} />
      <PostReviewButton isEditing={!!review} />
    </form>
  );
}

export { WriteReviewForm, type WriteReviewFormProps };
