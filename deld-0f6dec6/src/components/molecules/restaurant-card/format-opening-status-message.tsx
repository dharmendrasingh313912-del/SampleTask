import type { ReactElement } from "react";
import { formatTime12Hour } from "@/utils/opening-hours/format-time";
import type { OpeningStatus } from "@/utils/opening-hours/get-opening-status";

export { getOpeningStatus, type HoursData, type OpeningStatus } from "@/utils/opening-hours/get-opening-status";

function formatTimeWithMidnight(time24: string): string {
  if (time24 === "00:00" || time24 === "24:00") {
    return "Midnight";
  }
  return formatTime12Hour(time24);
}

function formatOpeningStatusMessage(status: OpeningStatus): ReactElement {
  let message: string;
  let isOpen: boolean;

  switch (status.type) {
    case "open": {
      const closingTimeFormatted = status.isClosingAtMidnight ? "Midnight" : formatTimeWithMidnight(status.closingTime);
      message = `Open until ${closingTimeFormatted}`;
      isOpen = true;
      break;
    }

    case "closed-all-day":
      message = "Closed today";
      isOpen = false;
      break;

    case "closed-not-open-yet":
      message = `Closed until ${formatTimeWithMidnight(status.openingTime)}`;
      isOpen = false;
      break;

    case "closed-already-closed": {
      const suffix = status.isTomorrow ? " tomorrow" : "";
      message = `Closed until ${formatTimeWithMidnight(status.nextOpeningTime)}${suffix}`;
      isOpen = false;
      break;
    }
  }

  const keywordClass = isOpen ? "text-green-700" : "text-red-700";

  const spaceIndex = message.indexOf(" ");
  const firstWord = spaceIndex !== -1 ? message.slice(0, spaceIndex) : message;
  const restOfMessage = spaceIndex !== -1 ? message.slice(spaceIndex) : "";

  return (
    <span>
      <span className={`${keywordClass} font-bold`}>{firstWord}</span>
      {restOfMessage}
    </span>
  );
}

export { formatOpeningStatusMessage };
