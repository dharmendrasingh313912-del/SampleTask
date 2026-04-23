import Link from "next/link";
import { Button } from "@/components/atoms/button/button";

function EmptyReviewsList() {
  return (
    <div className="mt-8 mb-16 flex w-[800px] flex-col items-center gap-8" data-testid="no-reviews-fallback">
      <p className="text-center text-lg font-semibold">You haven&#39;t written any reviews yet</p>
      <Button asChild size="xl">
        <Link href="/" className="text-inherit hover:no-underline">
          Browse Restaurants
        </Link>
      </Button>
    </div>
  );
}

export { EmptyReviewsList };
