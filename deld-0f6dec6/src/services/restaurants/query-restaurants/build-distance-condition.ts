import { type SQL, sql } from "drizzle-orm";
import { restaurantsTable } from "@/db/schema";
import type { DistanceFilterOption } from "@/models/restaurants/distance-filter-option";
import { distanceToRadius } from "@/utils/distance/distance-to-radius";
import { REFERENCE_LOCATION } from "@/utils/distance/reference-location";

function buildDistanceCondition(distance: DistanceFilterOption | null): SQL | undefined {
  if (!distance || distance === "birds-eye-view") {
    return undefined;
  }

  const radiusMiles = distanceToRadius(distance);
  const { lat: refLat, lng: refLng } = REFERENCE_LOCATION;

  const PI = 3.141592653589793;

  // Convert degrees to radians (SQLite doesn't have radians function)
  const refLatRad = (refLat * PI) / 180;
  const refLngRad = (refLng * PI) / 180;

  // Haversine formula for SQLite
  return sql`(
    3959 * acos(
      cos(${refLatRad}) *
      cos((json_extract(${restaurantsTable.location}, '$.coordinates.lat') * ${PI}) / 180) *
      cos(((json_extract(${restaurantsTable.location}, '$.coordinates.lng') * ${PI}) / 180) - ${refLngRad}) +
      sin(${refLatRad}) *
      sin((json_extract(${restaurantsTable.location}, '$.coordinates.lat') * ${PI}) / 180)
    ) <= ${radiusMiles}
  )`;
}

export { buildDistanceCondition };
