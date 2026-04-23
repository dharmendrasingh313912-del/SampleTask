import { Button } from "../../../atoms/button/button";
import { CollectionTileFallback } from "../../../molecules/collection-tile/collection-tile-fallback";

function CollectionItemFallback() {
  return (
    <div className="flex flex-row items-center justify-between gap-6 py-4">
      <div className="flex flex-row gap-4">
        <CollectionTileFallback size="mini" />
        <div className="flex flex-col justify-between">
          <div className="flex flex-col">
            <div className="flex h-5 w-48 items-center">
              <div className="h-[70%] w-full animate-pulse rounded bg-gray-200" />
            </div>
            <div className="flex h-4 w-32 items-center">
              <div className="h-[70%] w-full animate-pulse rounded bg-gray-200" />
            </div>
          </div>
          <div className="flex h-5 w-24 items-center">
            <div className="h-[70%] w-full animate-pulse rounded bg-gray-200" />
          </div>
        </div>
      </div>
      <Button variant="primary" size="xl" disabled>
        Save
      </Button>
    </div>
  );
}

export { CollectionItemFallback };
