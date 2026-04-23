import type { DistanceFilterOption } from "@/models/restaurants/distance-filter-option";

function distanceToRadius(distance: DistanceFilterOption): number {
  const mapping: Record<DistanceFilterOption, number> = {
    "birds-eye-view": 50,
    "driving-5mi": 5,
    "biking-2mi": 2,
    "walking-1mi": 1,
    "within-4-blocks": 0.25
  };
  return mapping[distance];
}

export { distanceToRadius };
