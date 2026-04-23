"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { SecondaryPagination } from "@/components/molecules/pagination/secondary/secondary-pagination";
import { ReviewCard } from "@/components/molecules/review-card/review-card";
import type { Review } from "@/models/reviews/review";
import { reviewsQueryOptions } from "@/queries/reviews/search/client-side";
import { scrollToElement } from "@/utils/dom/scroll-to-element";

type ClientSideReviewsListSectionProps = {
  restaurantId: string;
};

function ClientSideReviewsListSection(props: ClientSideReviewsListSectionProps) {
  const { restaurantId } = props;
  const [currentPage, setCurrentPage] = useState(1);

  const { data } = useSuspenseQuery(reviewsQueryOptions({ restaurantId, page: currentPage }));
  const { reviews, totalPages } = data;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    scrollToElement({ elementId: "recommended-reviews", extraSpacing: 32 });
  };

  return (
    <div className="mb-8 flex flex-col gap-10">
      {reviews.map((review: Review) => (
        <ReviewCard key={review.id} review={review} />
      ))}
      <SecondaryPagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
    </div>
  );
}

export { ClientSideReviewsListSection, type ClientSideReviewsListSectionProps };
