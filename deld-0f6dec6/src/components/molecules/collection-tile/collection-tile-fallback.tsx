type CollectionTileFallbackProps = {
  size?: "large" | "mini";
};

function CollectionTileFallback({ size = "large" }: CollectionTileFallbackProps) {
  if (size === "mini") {
    return (
      <div className="size-[60px] animate-pulse rounded bg-gray-200" data-testid="collection-tile-image-fallback" />
    );
  }

  return (
    <div className="flex w-[218px] flex-col">
      <div
        className="mb-4 size-[218px] animate-pulse rounded bg-gray-200"
        data-testid="collection-tile-image-fallback"
      />
      <div className="mb-1.5 flex h-5 items-center">
        <div className="h-[70%] w-32 animate-pulse rounded bg-gray-200" data-testid="collection-tile-name-fallback" />
      </div>
    </div>
  );
}

export { CollectionTileFallback, type CollectionTileFallbackProps };
