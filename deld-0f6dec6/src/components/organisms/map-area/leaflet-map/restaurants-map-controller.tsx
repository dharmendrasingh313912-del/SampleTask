import { Map } from "leaflet";
import { useRef } from "react";
import { Marker } from "react-leaflet";
import type { RestaurantMapMarker } from "@/models/restaurants/restaurant-map-marker";
import { REFERENCE_LOCATION } from "@/utils/distance/reference-location";
import LeafletMap from "./leaflet-map";
import { MarkerTooltip } from "./marker-tooltip/marker-tooltip";

type RestaurantsMapControllerProps = {
  markers: RestaurantMapMarker[];
};

function RestaurantsMapController(props: RestaurantsMapControllerProps) {
  const { markers } = props;
  const mapRef = useRef<Map | null>(null);
  const center: RestaurantMapMarker["coordinates"] = REFERENCE_LOCATION;

  return (
    <LeafletMap ref={mapRef} center={[center.lat, center.lng]}>
      {markers.map((marker: RestaurantMapMarker) => (
        <Marker key={marker.restaurantId} position={[marker.coordinates.lat, marker.coordinates.lng]}>
          <MarkerTooltip restaurantId={marker.restaurantId} />
        </Marker>
      ))}
    </LeafletMap>
  );
}

// Defalt export for dynamic import(...)
export default RestaurantsMapController;
export type { RestaurantsMapControllerProps };
