import type { ComponentProps, ComponentPropsWithoutRef } from "react";
import { getRatingDistribution } from "@/services/reviews/rating-distribution";
import { cn } from "@/utils/shadcn/cn";
import { Bar, BarFallback } from "./bar";

function Container({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div className={cn("flex flex-1 flex-col gap-4", className)} {...props}>
      {children}
    </div>
  );
}

type RatingDistributionProps = Omit<ComponentPropsWithoutRef<"div">, "children"> & {
  restaurantId: string;
};

async function RatingDistribution({ className, restaurantId, ...props }: RatingDistributionProps) {
  const distribution = await getRatingDistribution.cached(restaurantId);

  const totalReviews = Object.values(distribution).reduce((sum, count) => sum + count, 0);

  const calculateRatingPercentage = (stars: number) => {
    if (totalReviews === 0) return 0;
    const count = distribution[String(stars) as keyof typeof distribution];
    return Math.round((count / totalReviews) * 100);
  };

  const ratings = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    percentage: calculateRatingPercentage(stars)
  }));

  return (
    <Container className={className} data-testid="rating-distribution" {...props}>
      {ratings.map(({ stars, percentage }) => (
        <Bar key={stars} stars={stars} percentage={percentage} data-testid={`rating-bar-${stars}-stars`} />
      ))}
    </Container>
  );
}

type RatingDistributionFallbackProps = ComponentPropsWithoutRef<"div">;

function RatingDistributionFallback({ className, ...props }: RatingDistributionFallbackProps) {
  return (
    <Container className={className} data-testid="rating-distribution-fallback" {...props}>
      {Array.from({ length: 5 }).map((_, index) => (
        <BarFallback key={index} data-testid={`rating-bar-fallback-${index}`} />
      ))}
    </Container>
  );
}

export {
  RatingDistribution,
  RatingDistributionFallback,
  type RatingDistributionFallbackProps,
  type RatingDistributionProps
};
