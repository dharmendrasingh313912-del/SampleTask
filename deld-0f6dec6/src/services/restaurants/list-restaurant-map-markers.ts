import debugLib from "debug";
import { sql } from "drizzle-orm";
import { cache } from "react";
import { restaurantsTable } from "@/db/schema/restaurants";
import { db } from "@/db/setup-db";
import type { RestaurantMapMarker } from "@/models/restaurants/restaurant-map-marker";

const debug = debugLib("services:restaurants:list-map-markers");

async function listRestaurantMapMarkers(): Promise<RestaurantMapMarker[]> {
  debug("Fetching restaurant map markers");

  const results = await db
    .select({
      id: restaurantsTable.id,
      coordinates: sql<string>`json_extract(
        ${restaurantsTable.location},
        '$.coordinates'
      )`
    })
    .from(restaurantsTable);

  const markers: RestaurantMapMarker[] = results.map((result) => ({
    restaurantId: result.id,
    coordinates: JSON.parse(result.coordinates)
  }));

  debug(`Fetched ${markers.length} map markers`);

  return markers;
}

listRestaurantMapMarkers.cached = cache(listRestaurantMapMarkers);

export { listRestaurantMapMarkers };
