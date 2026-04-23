import { format, getDay, parse } from "date-fns";

export const DAYS: readonly string[] = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

export const DAY_ABBREVIATIONS: Readonly<Record<string, string>> = {
  sunday: "Sun",
  monday: "Mon",
  tuesday: "Tue",
  wednesday: "Wed",
  thursday: "Thu",
  friday: "Fri",
  saturday: "Sat"
};

export function getCurrentDayName(): string {
  const dayIndex = getDay(new Date());
  return DAYS[dayIndex] ?? "sunday";
}

export function formatTime12Hour(time24: string, padHours: boolean = false): string {
  const date = parse(time24, "HH:mm", new Date());
  const formatPattern = padHours ? "hh:mm a" : "h:mm a";
  return format(date, formatPattern);
}
