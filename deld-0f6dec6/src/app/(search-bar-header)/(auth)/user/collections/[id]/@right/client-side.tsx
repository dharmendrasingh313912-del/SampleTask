"use client";
import { useSuspenseQuery } from "@tanstack/react-query";
import dynamic from "next/dynamic";
import { MapAreaFallbackImage } from "@/components/organisms/map-area/map-area-fallback";
import { MapAreaRoot, MapAreaStickyPanel } from "@/components/organisms/map-area/sub-components";
import type { RestaurantMapMarker } from "@/models/restaurants/restaurant-map-marker";
import { collectionRestaurantsQueryOptions } from "@/queries/collections/collection-restaurants/client-side";

const LazyLoadedCollectionMap = dynamic(
  () => import("./collections-map-controller").then((mod) => ({ default: mod.default })),
  {
    ssr: false,
    loading: MapAreaFallbackImage
  }
);

type ClientSideCollectionMapProps = {
  collectionId: string;
};

function ClientSideCollectionMap(props: ClientSideCollectionMapProps) {
  const { collectionId } = props;
  const { data: collectionItems } = useSuspenseQuery(collectionRestaurantsQueryOptions({ collectionId }));

  const markers: RestaurantMapMarker[] = collectionItems.map((item) => ({
    restaurantId: item.restaurantId,
    coordinates: item.restaurant.location.coordinates
  }));

  return (
    <MapAreaRoot>
      <MapAreaStickyPanel>
        {process.env.NEXT_PUBLIC_OFFLINE_MODE ?
          <MapAreaFallbackImage />
        : <LazyLoadedCollectionMap markers={markers} />}
      </MapAreaStickyPanel>
    </MapAreaRoot>
  );
}

export { ClientSideCollectionMap };
