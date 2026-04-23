"use client";

import type { ComponentPropsWithoutRef } from "react";
import { useState } from "react";
import { Button } from "@/components/atoms/button/button";
import { RatingWidgetStarsInteractive } from "@/components/molecules/rating-widget/stars/rating-widget-stars-interactive";
import { useAuthDialog } from "@/contexts/auth-dialog-context";
import { SelectRatingContainer, SelectRatingLabel, SelectRatingRow } from "./sub-components";

const RATING_LABELS: Record<number, string> = {
  1: "Not good",
  2: "Could've been better",
  3: "OK",
  4: "Good",
  5: "Great"
};

type SelectRatingGuestProps = ComponentPropsWithoutRef<"div"> & {
  restaurantName: string;
};

function SelectRatingGuest({ restaurantName, className, ...props }: SelectRatingGuestProps) {
  const { openLogin } = useAuthDialog();
  const [hoveredRating, setHoveredRating] = useState<number>(0);

  const ratingText = hoveredRating > 0 ? RATING_LABELS[hoveredRating] : "Select your rating";

  return (
    <SelectRatingContainer className={className} {...props}>
      <SelectRatingRow>
        <RatingWidgetStarsInteractive
          size="large"
          initialRating={0}
          onRatingSelect={openLogin}
          onHoverChange={setHoveredRating}
        />
        <SelectRatingLabel>{ratingText}</SelectRatingLabel>
      </SelectRatingRow>
      <Button variant="link" onClick={openLogin} className="h-auto self-start p-0 text-sm font-bold text-sky-800">
        Start your review of {restaurantName}
      </Button>
    </SelectRatingContainer>
  );
}

export { SelectRatingGuest, type SelectRatingGuestProps };
