import type { ComponentProps } from "react";
import { getStarColorClass } from "./get-star-color-class";
import { StarIcon } from "./star-icon";
import { StarsContainer } from "./stars-container";

type StarType = "full" | "half" | "empty";

type RatingWidgetStarsProps = ComponentProps<"div"> & {
  rating: number;
  reviewsAvailable: boolean;
  size?: "small" | "base" | "large";
};

function RatingWidgetStars(props: RatingWidgetStarsProps) {
  const { rating, reviewsAvailable, size = "base", className, style, ...rest } = props;

  // Clamp rating between 1 and 5
  const clampedRating: number = Math.max(1, Math.min(5, rating));

  // Calculate star states based on 0.2 threshold
  const stars: StarType[] = Array.from({ length: 5 }, (_, index: number): StarType => {
    if (!reviewsAvailable) {
      return "empty";
    }

    const diff: number = clampedRating - index;

    if (diff >= 1) {
      return "full"; // Full star
    } else if (diff > 0.2 && diff < 0.8) {
      return "half"; // Half star
    } else if (diff >= 0.8) {
      return "full"; // Round up to full star
    } else {
      return "empty"; // Empty star
    }
  });

  const colorClass: string = reviewsAvailable ? getStarColorClass(clampedRating) : "";

  const getLeftHalfColor = (starType: StarType): string => {
    if (starType === "empty") {
      return "var(--empty-star-color)";
    }
    return "currentColor";
  };

  const getRightHalfColor = (starType: StarType): string => {
    if (starType === "full") {
      return "currentColor";
    }
    return "var(--empty-star-color)";
  };

  return (
    <StarsContainer size={size} className={className} style={style} {...rest}>
      {stars.map((starType: StarType, index: number) => (
        <span key={index} className={colorClass}>
          <StarIcon
            size={size}
            leftHalfColor={getLeftHalfColor(starType)}
            rightHalfColor={getRightHalfColor(starType)}
          />
        </span>
      ))}
    </StarsContainer>
  );
}

export { RatingWidgetStars, type RatingWidgetStarsProps };
