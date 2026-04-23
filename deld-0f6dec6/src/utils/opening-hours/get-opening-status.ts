import { getHours, getMinutes } from "date-fns";
import { DAYS, getCurrentDayName } from "./format-time";

export type HoursData = Record<
  string,
  {
    open: string;
    close: string;
  }
>;

export type OpeningStatus =
  | { type: "open"; closingTime: string; isClosingAtMidnight: boolean }
  | { type: "closed-all-day" }
  | { type: "closed-not-open-yet"; openingTime: string }
  | { type: "closed-already-closed"; nextOpeningTime: string; isTomorrow: boolean };

function parseTime(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return (hours ?? 0) * 60 + (minutes ?? 0);
}

function getNextDayName(currentDay: string): string {
  const currentIndex = DAYS.indexOf(currentDay);
  if (currentIndex === -1) return "monday";

  const nextDayIndex = (currentIndex + 1) % 7;
  return DAYS[nextDayIndex] ?? "monday";
}

export function getOpeningStatus(hours: HoursData): OpeningStatus {
  const now = new Date();
  const currentDay = getCurrentDayName();
  const currentTimeMinutes = getHours(now) * 60 + getMinutes(now);

  const todayHours = hours[currentDay];

  if (!todayHours || !todayHours.open || !todayHours.close) {
    // Restaurant is closed all day
    const nextDay = getNextDayName(currentDay);
    const nextDayHours = hours[nextDay];

    if (nextDayHours && nextDayHours.open) {
      return {
        type: "closed-already-closed",
        nextOpeningTime: nextDayHours.open,
        isTomorrow: true
      };
    }

    return { type: "closed-all-day" };
  }

  const openingTimeMinutes = parseTime(todayHours.open);
  const closingTimeMinutes = parseTime(todayHours.close);

  // Check if restaurant is open now
  // Handle two cases: normal hours (close > open) and after-midnight closing (close <= open)
  const isAfterMidnightClosing = closingTimeMinutes <= openingTimeMinutes;
  const isOpen =
    isAfterMidnightClosing ?
      currentTimeMinutes >= openingTimeMinutes || currentTimeMinutes < closingTimeMinutes
    : currentTimeMinutes >= openingTimeMinutes && currentTimeMinutes < closingTimeMinutes;

  if (isOpen) {
    return {
      type: "open",
      closingTime: todayHours.close,
      isClosingAtMidnight: todayHours.close === "00:00" || todayHours.close === "24:00"
    };
  }

  // Check if restaurant hasn't opened yet today
  if (currentTimeMinutes < openingTimeMinutes) {
    return {
      type: "closed-not-open-yet",
      openingTime: todayHours.open
    };
  }

  // Restaurant is already closed for today
  const nextDay = getNextDayName(currentDay);
  const nextDayHours = hours[nextDay];

  if (nextDayHours && nextDayHours.open) {
    return {
      type: "closed-already-closed",
      nextOpeningTime: nextDayHours.open,
      isTomorrow: true
    };
  }

  return { type: "closed-all-day" };
}
