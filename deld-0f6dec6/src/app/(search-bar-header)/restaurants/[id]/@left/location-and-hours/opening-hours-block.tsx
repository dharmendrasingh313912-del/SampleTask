import type { ComponentPropsWithoutRef } from "react";
import { DAY_ABBREVIATIONS, DAYS, formatTime12Hour, getCurrentDayName } from "@/utils/opening-hours/format-time";
import type { HoursData } from "@/utils/opening-hours/get-opening-status";
import { getOpeningStatus } from "@/utils/opening-hours/get-opening-status";
import { cn } from "@/utils/shadcn/cn";

type OpeningHoursBlockProps = ComponentPropsWithoutRef<"div"> & {
  hours: HoursData;
};

function OpeningHoursBlock({ hours, className, ...props }: OpeningHoursBlockProps) {
  const currentDay = getCurrentDayName();
  const openingStatus = getOpeningStatus(hours);
  const isOpen = openingStatus.type === "open";

  return (
    <div className={cn("flex flex-col gap-2 py-2", className)} data-testid="opening-hours-block" {...props}>
      {DAYS.map((day) => {
        const dayHours = hours[day];
        const isCurrentDay = day === currentDay;
        const dayAbbreviation = DAY_ABBREVIATIONS[day];

        if (!dayHours || !dayHours.open || !dayHours.close) {
          return (
            <div key={day} className="flex flex-row gap-4 text-base font-semibold" data-testid={`hours-${day}`}>
              <span className="w-12">{dayAbbreviation}</span>
              <span data-testid={`hours-${day}-status`}>Closed</span>
            </div>
          );
        }

        const openingTime = formatTime12Hour(dayHours.open, true);
        const closingTime = formatTime12Hour(dayHours.close, true);

        return (
          <div key={day} className="flex flex-row gap-4 text-base font-semibold" data-testid={`hours-${day}`}>
            <span className="w-12">{dayAbbreviation}</span>
            <span data-testid={`hours-${day}-time`}>
              {openingTime} - {closingTime}
            </span>
            {isCurrentDay && (
              <span className={isOpen ? "text-green-700" : "text-red-700"} data-testid="hours-current-status">
                {isOpen ? "Open" : "Closed"}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export { OpeningHoursBlock };
