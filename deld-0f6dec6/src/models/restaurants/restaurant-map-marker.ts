import type { RestaurantLocation } from "./restaurant";

export type RestaurantMapMarker = {
  restaurantId: string;
  coordinates: RestaurantLocation["coordinates"];
};
