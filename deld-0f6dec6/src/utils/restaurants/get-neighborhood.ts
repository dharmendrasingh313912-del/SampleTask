import type { Restaurant } from "@/models/restaurants/restaurant";

export function getNeighborhood(restaurant: Restaurant): string | undefined {
  return (
    restaurant.location.neighborhood?.trim() ||
    restaurant.location.district?.trim() ||
    restaurant.location.address?.city
  );
}
