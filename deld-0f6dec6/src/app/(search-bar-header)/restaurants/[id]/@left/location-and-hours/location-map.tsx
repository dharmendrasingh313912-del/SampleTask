"use client";

import { map as createMap } from "leaflet";
import { Marker } from "react-leaflet";
import LeafletMap from "@/components/organisms/map-area/leaflet-map/leaflet-map";
import styles from "./location-map.module.css";

type LocationMapProps = {
  coordinates: {
    lat: number;
    lng: number;
  };
};

function calculateAdjustedCenter(coordinates: { lat: number; lng: number }, zoom: number): [number, number] {
  const markerHeight = 40;
  const pixelOffset = markerHeight / 2;

  const map = createMap(document.createElement("div"));
  map.setView([coordinates.lat, coordinates.lng], zoom);

  const point = map.project([coordinates.lat, coordinates.lng], zoom);
  point.y -= pixelOffset;
  const adjustedLatLng = map.unproject(point, zoom);

  map.remove();

  return [adjustedLatLng.lat, adjustedLatLng.lng];
}

function LocationMap({ coordinates }: LocationMapProps) {
  const zoom = 15;
  const center = calculateAdjustedCenter(coordinates, zoom);

  return (
    <LeafletMap
      center={center}
      zoom={zoom}
      scrollWheelZoom={false}
      dragging={false}
      zoomControl={false}
      className={styles["map"]}
    >
      <Marker position={[coordinates.lat, coordinates.lng]} />
    </LeafletMap>
  );
}

// Defalt export for dynamic import(...)
export default LocationMap;
export type { LocationMapProps };
