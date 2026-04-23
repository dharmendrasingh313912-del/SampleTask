import { RestaurantPhotosGalleryFallback } from "@/components/organisms/restaurant-photos-gallery/restaurant-photos-gallery-fallback";
import { LeftColumnContent } from "../sub-components";
import { CollectionInfoFallback } from "./collection-info/collection-info-fallback";
import { CollectionItemsListFallback } from "./collection-items-list/collection-items-list-fallback";

function LeftPageFallback() {
  return (
    <LeftColumnContent>
      <RestaurantPhotosGalleryFallback />
      <CollectionInfoFallback />
      <CollectionItemsListFallback />
    </LeftColumnContent>
  );
}

export { LeftPageFallback };
