import type { DistanceFilterOption } from "@/models/restaurants/distance-filter-option";

const DISTANCE_FILTER_VALUES = [
  "birds-eye-view",
  "driving-5mi",
  "biking-2mi",
  "walking-1mi",
  "within-4-blocks"
] as const;

const DISTANCE_FILTER_LABELS: Record<DistanceFilterOption, string> = {
  "birds-eye-view": "Bird's-eye View",
  "driving-5mi": "Driving (5 mi.)",
  "biking-2mi": "Biking (2 mi.)",
  "walking-1mi": "Walking (1 mi.)",
  "within-4-blocks": "Within 4 blocks"
};

export { DISTANCE_FILTER_LABELS, DISTANCE_FILTER_VALUES };
