function ReviewAuthorInfoFallback() {
  return (
    <div className="mb-6 flex flex-row gap-3">
      <div className="size-16 animate-pulse rounded-full bg-gray-200" />
      <div className="flex flex-col gap-1">
        <div className="flex flex-col">
          <div className="flex h-6 w-32 items-center">
            <div className="h-[66.67%] w-full animate-pulse rounded bg-gray-200" />
          </div>
          <div className="flex h-5 w-24 items-center">
            <div className="h-[70%] w-full animate-pulse rounded bg-gray-200" />
          </div>
        </div>
        <div className="flex h-5 w-28 items-center">
          <div className="h-[70%] w-full animate-pulse rounded bg-gray-200" />
        </div>
      </div>
    </div>
  );
}

export { ReviewAuthorInfoFallback };
