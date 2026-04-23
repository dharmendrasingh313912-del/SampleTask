import type { ReactElement } from "react";
import { formatTime12Hour, getCurrentDayName } from "@/utils/opening-hours/format-time";
import type { HoursData, OpeningStatus } from "@/utils/opening-hours/get-opening-status";

function formatOpeningStatusMessage(status: OpeningStatus, hours: HoursData): ReactElement {
  const isOpen = status.type === "open";
  const currentDay = getCurrentDayName();
  const todayHours = hours[currentDay]!;

  const openingTimeFormatted = formatTime12Hour(todayHours.open);
  const closingTimeFormatted = formatTime12Hour(todayHours.close);
  const statusText = isOpen ? "Open" : "Closed";
  const keywordClass = isOpen ? "text-green-300" : "text-red-300";

  return (
    <span>
      <span className={`${keywordClass} font-bold`}>{statusText}</span>
      {` ${openingTimeFormatted} - ${closingTimeFormatted}`}
    </span>
  );
}

export { formatOpeningStatusMessage };
