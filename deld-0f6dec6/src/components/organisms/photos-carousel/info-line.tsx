"use client";

import { Check } from "lucide-react";
import { Fragment } from "react";
import type { Restaurant } from "@/models/restaurants/restaurant";
import { scrollToElement } from "@/utils/dom/scroll-to-element";
import { getOpeningStatus } from "@/utils/opening-hours/get-opening-status";
import { cn } from "@/utils/shadcn/cn";
import { formatOpeningStatusMessage } from "./format-opening-status-message";

function insertBetween<T>(arr: T[], separator: T): T[] {
  return arr.reduce((acc, item, i) => (i === 0 ? [item] : [...acc, separator, item]), [] as T[]);
}

type InfoLineProps = {
  restaurant: Restaurant;
  className?: string;
};

function InfoLine(props: InfoLineProps) {
  const { restaurant, className } = props;

  const separator = (
    <span className="mx-1 w-[14px] text-center text-base font-bold text-white" aria-hidden="true">
      •
    </span>
  );

  const firstLineSegments = [
    <div key="claimed" className="flex items-center gap-2">
      <div className="flex h-4 w-4 items-center justify-center rounded-full bg-blue-300">
        <Check className="h-2.5 w-2.5 stroke-black stroke-[3]" />
      </div>
      <span className="text-base font-bold text-blue-300">Claimed</span>
    </div>,
    <span key="price" className="text-base font-extrabold text-white">
      {restaurant.priceRange}
    </span>,
    <span key="cuisine" className="text-base font-extrabold text-white">
      {restaurant.cuisine.join(", ")}
    </span>
  ];

  const firstLineWithSeparators = insertBetween(firstLineSegments, separator);

  const openingStatus = getOpeningStatus(restaurant.hours);
  const statusMessage = formatOpeningStatusMessage(openingStatus, restaurant.hours);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-center">
        {firstLineWithSeparators.map((item, index) => (
          <Fragment key={index}>{item}</Fragment>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <div className="text-base font-bold text-white">{statusMessage}</div>
        <button
          onClick={() => scrollToElement({ elementId: "location-hours", updateUrlHash: true, extraSpacing: 32 })}
          className={cn(
            "flex h-6 items-center rounded-lg bg-white/12 px-2 text-sm font-bold text-white transition-colors",
            "hover:bg-white/32"
          )}
          data-testid="see-hours-button"
        >
          See hours
        </button>
      </div>
    </div>
  );
}

export { InfoLine, type InfoLineProps };
