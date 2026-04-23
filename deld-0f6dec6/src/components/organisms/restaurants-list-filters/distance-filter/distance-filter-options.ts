import { DISTANCE_FILTER_LABELS } from "@/features/restaurants/distance-filter-option";
import type { DistanceFilterOption } from "@/models/restaurants/distance-filter-option";

type DistanceOption = {
  id: DistanceFilterOption;
  label: string;
};

const DISTANCE_FILTER_OPTIONS: DistanceOption[] = [
  { id: "birds-eye-view", label: DISTANCE_FILTER_LABELS["birds-eye-view"] },
  { id: "driving-5mi", label: DISTANCE_FILTER_LABELS["driving-5mi"] },
  { id: "biking-2mi", label: DISTANCE_FILTER_LABELS["biking-2mi"] },
  { id: "walking-1mi", label: DISTANCE_FILTER_LABELS["walking-1mi"] },
  { id: "within-4-blocks", label: DISTANCE_FILTER_LABELS["within-4-blocks"] }
];

export { DISTANCE_FILTER_OPTIONS };
export type { DistanceOption };
