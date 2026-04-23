import type { SuggestedFilterOption } from "@/models/restaurants/suggested-filter-option";

function mapSuggestedFilterToFeatureKey(filter: SuggestedFilterOption): string {
  const mapping: Record<SuggestedFilterOption, string> = {
    reservations: "reservations",
    "online-waitlist": "onlineWaitlist",
    delivery: "delivery",
    takeout: "takeout",
    dinner: "goodForDinner"
  };
  return mapping[filter];
}

export { mapSuggestedFilterToFeatureKey };
