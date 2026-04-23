"use client";

import type { ComponentProps } from "react";
import { useState } from "react";
import { cn } from "@/utils/shadcn/cn";
import { getStarColorClass } from "./get-star-color-class";
import { StarIcon } from "./star-icon";
import { StarsContainer } from "./stars-container";

type RatingWidgetStarsInteractiveProps = Omit<ComponentProps<"div">, "onClick"> & {
  size?: "small" | "base" | "large";
  initialRating?: number;
  onRatingSelect?: (rating: number) => void;
  onHoverChange?: (rating: number) => void;
};

function RatingWidgetStarsInteractive(props: RatingWidgetStarsInteractiveProps) {
  const { size = "base", initialRating = 0, onRatingSelect, onHoverChange, className, style, ...rest } = props;

  const [hoveredRating, setHoveredRating] = useState<number>(0);

  const displayRating = hoveredRating > 0 ? hoveredRating : initialRating;
  const colorClass = getStarColorClass(displayRating);

  const handleHoverChange = (rating: number) => {
    setHoveredRating(rating);
    onHoverChange?.(rating);
  };

  return (
    <StarsContainer size={size} className={className} style={style} onMouseLeave={() => handleHoverChange(0)} {...rest}>
      {Array.from({ length: 5 }, (_, index) => {
        const starRating = index + 1;
        const isFilled = starRating <= displayRating;
        const fillColor = isFilled ? "currentColor" : "var(--empty-star-color)";

        return (
          <button
            key={index}
            type="button"
            data-testid={`rating-star-${starRating}`}
            className={cn("cursor-pointer", isFilled ? colorClass : "")}
            onMouseEnter={() => handleHoverChange(starRating)}
            onClick={() => onRatingSelect?.(starRating)}
          >
            <StarIcon size={size} leftHalfColor={fillColor} rightHalfColor={fillColor} />
          </button>
        );
      })}
    </StarsContainer>
  );
}

export { RatingWidgetStarsInteractive, type RatingWidgetStarsInteractiveProps };
