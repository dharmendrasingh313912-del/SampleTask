"use client";

import "leaflet/dist/leaflet.css";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { Map } from "leaflet";
import { memo, type Ref, useImperativeHandle, useRef } from "react";
import { MapContainer, type MapContainerProps, TileLayer } from "react-leaflet";
import { useLeafletMapCleanup } from "@/hooks/use-leaflet-map-cleanup";
import { cn } from "@/utils/shadcn/cn";
import { fixLeafletIcons } from "./fix-leaflet-icons";
import styles from "./leaflet-map-styles.module.css";

const leafletIconsQueryOptions = queryOptions({
  queryKey: ["leaflet-icons-initialization"],
  // returning any value is mandatory
  async queryFn(): Promise<null> {
    await fixLeafletIcons();
    return null;
  },
  staleTime: Infinity,
  gcTime: Infinity
});

/* SUPER IMPORTANT - PROPS MUST BE IMMUTABLE, OTHERWISE RENDERING ERROR WILL OCCUR */
type LeafletMapProps = Omit<MapContainerProps, "children" | "ref"> & {
  children?: MapContainerProps["children"];
  includeTileLayer?: boolean;
  ref?: Ref<Map | null>;
};

function LeafletMap(props: LeafletMapProps) {
  const { children, includeTileLayer = true, className, ref, ...restOfProps } = props;
  const mapInstanceRef = useRef<Map | null>(null);
  const containerKey = useLeafletMapCleanup(mapInstanceRef);

  // This will suspend the component until icons are configured.
  useSuspenseQuery(leafletIconsQueryOptions);

  const apiKey = process.env["NEXT_PUBLIC_MAPTILER_API_KEY"] || "get_your_own_OpIi9ZULNHzrESv6T2vL";

  useImperativeHandle<Map | null, Map | null>(ref, () => mapInstanceRef.current);

  return (
    <MapContainer
      key={containerKey}
      ref={mapInstanceRef}
      zoom={13}
      scrollWheelZoom
      {...restOfProps}
      className={cn(styles["map"], className)}
    >
      {includeTileLayer && (
        <TileLayer
          attribution='&copy; <a href="https://www.maptiler.com/copyright/">MapTiler</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url={`https://api.maptiler.com/maps/streets-v2/{z}/{x}/{y}.png?key=${apiKey}`}
        />
      )}

      {children}
    </MapContainer>
  );
}

/*
 * This is an exception - even though we use React Compiler, we need to memoize it explicitly
 * as re-render of this component is prohibited and will cause an error.
 */
export default memo(LeafletMap);
