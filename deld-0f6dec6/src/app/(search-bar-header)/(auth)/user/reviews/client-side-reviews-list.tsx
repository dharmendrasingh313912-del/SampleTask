"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import { Fragment, useState } from "react";
import { Divider } from "@/components/atoms/divider/divider";
import { MyReviewCard } from "@/components/molecules/my-review-card/my-review-card";
import { SecondaryPagination } from "@/components/molecules/pagination/secondary/secondary-pagination";
import type { Review } from "@/models/reviews/review";
import { userReviewsQueryOptions } from "@/queries/reviews/user-search/client-side";
import { scrollToElement } from "@/utils/dom/scroll-to-element";
import { EmptyReviewsList } from "./empty-reviews-list";

function ClientSideReviewsList() {
  const [currentPage, setCurrentPage] = useState(1);

  const { data } = useSuspenseQuery(userReviewsQueryOptions({ page: currentPage }));
  const { reviews, totalPages } = data;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    scrollToElement({ elementId: "reviews-heading", extraSpacing: 32 });
  };

  if (totalPages === 0) {
    return <EmptyReviewsList />;
  }

  return (
    <>
      <div className="flex w-[800px] flex-col gap-6">
        {reviews.map((review: Review, index: number) => (
          <Fragment key={review.id}>
            <MyReviewCard
              restaurantId={review.restaurantId}
              rating={review.rating}
              date={review.date}
              text={review.text}
              photos={review.photos}
            />
            {index < reviews.length - 1 && <Divider />}
          </Fragment>
        ))}
      </div>
      <SecondaryPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        className="mt-8 w-[800px]"
      />
    </>
  );
}

export { ClientSideReviewsList };
