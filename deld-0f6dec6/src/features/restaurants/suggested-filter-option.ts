import type { SuggestedFilterOption } from "@/models/restaurants/suggested-filter-option";

const SUGGESTED_FILTER_VALUES = ["reservations", "online-waitlist", "delivery", "takeout", "dinner"] as const;

const SUGGESTED_FILTER_LABELS: Record<SuggestedFilterOption, string> = {
  reservations: "Reservations",
  "online-waitlist": "Offers Online Waitlist",
  delivery: "Offers Delivery",
  takeout: "Offers Takeout",
  dinner: "Good for Dinner"
};

export { SUGGESTED_FILTER_LABELS, SUGGESTED_FILTER_VALUES };
