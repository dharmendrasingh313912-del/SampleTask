import { type ComponentProps, Suspense } from "react";
import { cn } from "@/utils/shadcn/cn";
import { ReviewActionButtonFallback } from "./review-action-button/fallback";
import { ServerSideReviewActionButton } from "./review-action-button/server-side";
import { SaveActionButtonFallback } from "./save-action-button/fallback";
import { ServerSideSaveActionButton } from "./save-action-button/server-side";

type QuickActionButtonsProps = ComponentProps<"div"> & {
  restaurantId: string;
};

function QuickActionButtons(props: QuickActionButtonsProps) {
  const { restaurantId, className, ...rest } = props;

  return (
    <div className={cn("mb-4 flex flex-row gap-2", className)} {...rest}>
      <Suspense fallback={<ReviewActionButtonFallback />}>
        <ServerSideReviewActionButton restaurantId={restaurantId} />
      </Suspense>
      <Suspense fallback={<SaveActionButtonFallback />}>
        <ServerSideSaveActionButton restaurantId={restaurantId} />
      </Suspense>
    </div>
  );
}

export { QuickActionButtons, type QuickActionButtonsProps };
