import { Avatar } from "@/components/atoms/avatar/avatar";

function CollectionInfoFallback() {
  return (
    <div className="m-9 flex flex-col" data-testid="collection-info-fallback">
      <div className="mb-[18px] flex flex-row items-center justify-between">
        <div className="flex h-9 w-64 items-center">
          <div className="h-[83.33%] w-full animate-pulse rounded bg-gray-200" />
        </div>
        <div className="flex h-[18px] w-40 items-center">
          <div className="h-[77.78%] w-full animate-pulse rounded bg-gray-200" />
        </div>
      </div>

      <div className="flex flex-row items-center gap-2">
        <Avatar className="size-[30px]">
          <div className="size-full animate-pulse rounded-full bg-gray-200" />
        </Avatar>

        <div className="flex flex-col">
          <div className="flex h-[18px] w-24 items-center">
            <div className="h-[77.78%] w-full animate-pulse rounded bg-gray-200" />
          </div>

          <div className="text-secondary-foreground flex h-5 w-[28px] items-center">
            <div className="h-[70%] w-full animate-pulse rounded bg-gray-200" />
          </div>
        </div>
      </div>
    </div>
  );
}

export { CollectionInfoFallback };
