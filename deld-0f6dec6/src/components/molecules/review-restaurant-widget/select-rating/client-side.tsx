"use client";

import { useRouter } from "next/navigation";
import type { ComponentPropsWithoutRef } from "react";
import { useState } from "react";
import { RatingWidgetStarsInteractive } from "@/components/molecules/rating-widget/stars/rating-widget-stars-interactive";
import { SelectRatingContainer, SelectRatingLabel, SelectRatingRow } from "./sub-components";

const RATING_LABELS: Record<number, string> = {
  1: "Not good",
  2: "Could've been better",
  3: "OK",
  4: "Good",
  5: "Great"
};

type ClientSideSelectRatingProps = ComponentPropsWithoutRef<"div"> & {
  restaurantName: string;
  initialRating: number;
  linkHref: string;
  linkText: string;
};

export function ClientSideSelectRating({
  restaurantName,
  initialRating,
  linkHref,
  linkText,
  className,
  ...props
}: ClientSideSelectRatingProps) {
  const router = useRouter();
  const [hoveredRating, setHoveredRating] = useState<number>(0);

  const displayRating = hoveredRating || initialRating;
  const ratingText = displayRating > 0 ? RATING_LABELS[displayRating] : "Select your rating";

  const handleRatingSelect = (rating: number) => {
    const url = new URL(linkHref, window.location.origin);
    url.searchParams.set("rating", String(rating));
    router.push(url.pathname + url.search);
  };

  return (
    <SelectRatingContainer className={className} {...props}>
      <SelectRatingRow>
        <RatingWidgetStarsInteractive
          size="large"
          initialRating={initialRating}
          onHoverChange={setHoveredRating}
          onRatingSelect={handleRatingSelect}
        />
        <SelectRatingLabel>{ratingText}</SelectRatingLabel>
      </SelectRatingRow>
      <a href={linkHref} className="text-sm font-bold">
        {linkText}
      </a>
    </SelectRatingContainer>
  );
}
