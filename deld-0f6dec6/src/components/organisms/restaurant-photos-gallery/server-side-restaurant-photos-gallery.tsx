import "server-only";
import assert from "assert";
import type { Restaurant } from "@/models/restaurants/restaurant";
import { findCollectionById } from "@/services/collections/collections/find-collection-by-id";
import { findRestaurant } from "@/services/restaurants/find-restaurant";
import { ClientSideRestaurantPhotosGallery } from "./client-side-restaurant-photos-gallery";

type ServerSideRestaurantPhotosGalleryProps = {
  collectionId: string;
};

async function ServerSideRestaurantPhotosGallery({ collectionId }: ServerSideRestaurantPhotosGalleryProps) {
  const collection = await findCollectionById.cached(collectionId);
  assert.ok(collection, "Collection not found");

  const restaurants: Restaurant[] = await Promise.all(
    collection.items.map((item) =>
      findRestaurant.cached(item.restaurantId).then((restaurant: Restaurant | null): Restaurant => {
        assert.ok(restaurant, "Restaurant not found");
        return restaurant;
      })
    )
  );

  return <ClientSideRestaurantPhotosGallery restaurants={restaurants} />;
}

export { ServerSideRestaurantPhotosGallery };
