import { Skeleton } from "@/components/atoms/skeleton/skeleton";

function ReviewActionButtonFallback() {
  return <Skeleton className="h-11 w-[175px] rounded-lg" data-testid="review-action-button-skeleton" />;
}

export { ReviewActionButtonFallback };
