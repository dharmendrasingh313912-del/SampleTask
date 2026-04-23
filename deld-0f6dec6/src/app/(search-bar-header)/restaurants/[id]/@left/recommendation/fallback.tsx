function RecommendBusinessFallback() {
  return (
    <div className="my-4 flex flex-row items-center gap-6" data-testid="recommend-business-skeleton">
      <h4 className="font-secondary text-base font-bold">Do you recommend this business?</h4>
      <div className="flex flex-row gap-3">
        <div className="h-12 w-24 animate-pulse rounded-md bg-gray-200" />
        <div className="h-12 w-24 animate-pulse rounded-md bg-gray-200" />
        <div className="h-12 w-24 animate-pulse rounded-md bg-gray-200" />
      </div>
    </div>
  );
}

export { RecommendBusinessFallback };
