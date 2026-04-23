function ReviewsListPaginationFallback() {
  return (
    <div className="flex flex-row items-center justify-between gap-6" data-testid="reviews-pagination-loading">
      <div className="flex h-[30px] w-[300px] items-center">
        <div className="h-[66.67%] w-full animate-pulse rounded bg-gray-200" />
      </div>
      <div className="flex h-5 w-[60px] items-center">
        <div className="h-[70%] w-full animate-pulse rounded bg-gray-200" />
      </div>
    </div>
  );
}

export { ReviewsListPaginationFallback };
