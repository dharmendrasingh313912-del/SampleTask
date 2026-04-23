import { CollectionTileFallback } from "@/components/molecules/collection-tile/collection-tile-fallback";

function CollectionsGridFallback() {
  return (
    <div className="grid w-[800px] grid-cols-3 gap-[30px]" data-testid="collections-grid-fallback">
      <CollectionTileFallback />
      <CollectionTileFallback />
      <CollectionTileFallback />
    </div>
  );
}

export { CollectionsGridFallback };
