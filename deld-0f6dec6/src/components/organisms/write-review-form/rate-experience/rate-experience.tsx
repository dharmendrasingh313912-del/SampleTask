"use client";

import { useState } from "react";
import type { Control, UseFormSetValue } from "react-hook-form";
import { useWatch } from "react-hook-form";
import { RatingWidgetStarsInteractive } from "@/components/molecules/rating-widget/stars/rating-widget-stars-interactive";
import type { WriteReviewFormData } from "../use-write-review-form";

const RATING_LABELS: Record<number, string> = {
  1: "Not good",
  2: "Could've been better",
  3: "OK",
  4: "Good",
  5: "Great"
};

type RateExperienceProps = {
  control: Control<WriteReviewFormData>;
  setValue: UseFormSetValue<WriteReviewFormData>;
  error?: string;
};

export function RateExperience({ control, setValue, error }: RateExperienceProps) {
  const [hoveredRating, setHoveredRating] = useState<number>(0);
  const selectedRating = useWatch({ control, name: "rating" });

  const displayRating = hoveredRating || selectedRating;
  const ratingText = displayRating > 0 ? RATING_LABELS[displayRating] : "Select your rating";

  return (
    <div className="flex flex-col gap-2">
      <h2 className="font-secondary text-base font-bold">Rate your experience</h2>
      <div className="flex items-center gap-2">
        <RatingWidgetStarsInteractive
          size="large"
          initialRating={selectedRating}
          onRatingSelect={(rating) => setValue("rating", rating, { shouldValidate: true })}
          onHoverChange={setHoveredRating}
        />
        <span data-testid="rating-label" className="text-secondary-foreground text-sm font-medium">
          {ratingText}
        </span>
      </div>
      {error && <p className="text-destructive text-sm font-medium">{error}</p>}
    </div>
  );
}
