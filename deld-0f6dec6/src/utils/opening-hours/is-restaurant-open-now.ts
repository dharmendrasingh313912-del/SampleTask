import { getOpeningStatus, type HoursData } from "./get-opening-status";

export function isRestaurantOpenNow(hours: HoursData): boolean {
  const status = getOpeningStatus(hours);
  return status.type === "open";
}
