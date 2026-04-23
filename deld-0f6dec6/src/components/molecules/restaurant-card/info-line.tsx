import { MapPin } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import type { Restaurant } from "@/models/restaurants/restaurant";
import { cn } from "@/utils/shadcn/cn";
import { formatOpeningStatusMessage, getOpeningStatus, type OpeningStatus } from "./format-opening-status-message";

function insertBetween<T>(arr: T[], separator: T): T[] {
  return arr.reduce((acc, item, i) => (i === 0 ? [item] : [...acc, separator, item]), [] as T[]);
}

type InfoLineProps = {
  neighborhood: string | undefined;
  priceRange: string;
  hours: Restaurant["hours"];
  className?: string;
};

function InfoLine(props: InfoLineProps) {
  const { neighborhood, priceRange, hours, className } = props;

  const segments: ReactNode[] = [];

  if (neighborhood) {
    segments.push(
      <>
        <MapPin className="h-4 w-4" />
        <span>{neighborhood}</span>
      </>
    );
  }

  segments.push(<span>{priceRange}</span>);

  const openingStatus: OpeningStatus = getOpeningStatus(hours);
  segments.push(formatOpeningStatusMessage(openingStatus));

  const separator = (
    <span data-separator="true" className="text-sm">
      •
    </span>
  );

  const segmentsWithSeparators = insertBetween(segments, separator);

  return (
    <div className={cn("[&>*[data-separator]]:font-regular flex items-center gap-1 text-sm font-bold", className)}>
      {segmentsWithSeparators.map((item, index) => (
        <Fragment key={index}>{item}</Fragment>
      ))}
    </div>
  );
}

export { InfoLine, type InfoLineProps };
