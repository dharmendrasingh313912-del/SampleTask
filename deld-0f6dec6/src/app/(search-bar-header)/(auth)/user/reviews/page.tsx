import "server-only";
import type { Metadata } from "next";
import { type CSSProperties, Suspense } from "react";
import { HEADER_HEIGHT } from "@/config/ui/header";
import { ReviewsListFallback } from "./reviews-list-fallback";
import { ServerSideReviewsList } from "./server-side-reviews-list";

export const metadata: Metadata = {
  title: "My Reviews - Deld"
};

async function ReviewsPage() {
  return (
    <div className="mx-auto flex w-[880px] flex-col p-10 pt-8">
      <h1
        id="reviews-heading"
        className="font-secondary mb-8 scroll-mt-[calc(var(--header-height)+32px)] text-[28px] font-bold"
        style={
          {
            "--header-height": `${HEADER_HEIGHT}px`
          } as CSSProperties
        }
      >
        Reviews
      </h1>
      <Suspense fallback={<ReviewsListFallback />}>
        <ServerSideReviewsList />
      </Suspense>
    </div>
  );
}

export default ReviewsPage;
