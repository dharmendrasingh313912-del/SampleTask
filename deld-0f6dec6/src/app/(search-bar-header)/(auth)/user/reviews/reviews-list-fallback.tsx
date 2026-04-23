import { Divider } from "@/components/atoms/divider/divider";
import { MyReviewCardFallback } from "@/components/molecules/my-review-card/my-review-card-fallback";
import { SecondaryPaginationFallback } from "@/components/molecules/pagination/secondary/secondary-pagination-fallback";

export function ReviewsListFallback() {
  return (
    <>
      <div className="flex w-[800px] flex-col gap-6">
        <MyReviewCardFallback photosCount={2} />
        <Divider />
        <MyReviewCardFallback />
        <Divider />
        <MyReviewCardFallback />
      </div>

      <SecondaryPaginationFallback className="mt-8 w-[800px]" />
    </>
  );
}
