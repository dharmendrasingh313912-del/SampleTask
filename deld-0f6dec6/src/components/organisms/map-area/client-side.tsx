"use client";
import { useSuspenseQuery } from "@tanstack/react-query";
import dynamic from "next/dynamic";
import { restaurantMapMarkersQueryOptions } from "@/queries/restaurants/map-markers/client-side";
import { MapAreaFallbackImage } from "./map-area-fallback";
import { MapAreaRoot, MapAreaStickyPanel } from "./sub-components";

const LazyLoadedLeafletMap = dynamic(
  () => import("./leaflet-map/restaurants-map-controller").then((mod) => ({ default: mod.default })),
  {
    ssr: false,
    loading: MapAreaFallbackImage
  }
);

function ClientSideMapArea() {
  const { data: markers } = useSuspenseQuery(restaurantMapMarkersQueryOptions());

  return (
    <MapAreaRoot>
      <MapAreaStickyPanel>
        {process.env.NEXT_PUBLIC_OFFLINE_MODE ?
          <MapAreaFallbackImage />
        : <LazyLoadedLeafletMap markers={markers} />}
      </MapAreaStickyPanel>
    </MapAreaRoot>
  );
}

export { ClientSideMapArea };
