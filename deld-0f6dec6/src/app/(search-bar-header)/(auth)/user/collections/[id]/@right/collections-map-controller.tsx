import { LatLngBounds, Map } from "leaflet";
import { useEffect, useRef } from "react";
import { Marker, useMap } from "react-leaflet";
import LeafletMap from "@/components/organisms/map-area/leaflet-map/leaflet-map";
import { MarkerTooltip } from "@/components/organisms/map-area/leaflet-map/marker-tooltip/marker-tooltip";
import type { RestaurantMapMarker } from "@/models/restaurants/restaurant-map-marker";

type CollectionsMapControllerProps = {
  markers: RestaurantMapMarker[];
};

function MapBoundsController({ markers }: { markers: RestaurantMapMarker[] }) {
  const map = useMap();

  useEffect(() => {
    if (markers.length === 0) return;

    if (markers.length === 1) {
      const marker = markers[0];
      if (marker) {
        map.setView([marker.coordinates.lat, marker.coordinates.lng], 13);
      }
      return;
    }

    const bounds = new LatLngBounds(markers.map((marker) => [marker.coordinates.lat, marker.coordinates.lng]));
    map.fitBounds(bounds, { padding: [50, 50] });
  }, [map, markers]);

  return null;
}

function CollectionsMapController(props: CollectionsMapControllerProps) {
  const { markers } = props;
  const mapRef = useRef<Map | null>(null);

  const center = markers.length > 0 && markers[0] ? markers[0].coordinates : { lat: 37.7749, lng: -122.4194 };

  return (
    <LeafletMap ref={mapRef} center={[center.lat, center.lng]}>
      <MapBoundsController markers={markers} />
      {markers.map((marker: RestaurantMapMarker) => (
        <Marker key={marker.restaurantId} position={[marker.coordinates.lat, marker.coordinates.lng]}>
          <MarkerTooltip restaurantId={marker.restaurantId} />
        </Marker>
      ))}
    </LeafletMap>
  );
}

// Defalt export for dynamic import(...)
export default CollectionsMapController;
export type { CollectionsMapControllerProps };
