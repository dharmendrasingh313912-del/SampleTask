"use client";

import { useEffect, useState } from "react";
import { useRestaurantsSearch } from "@/contexts/restaurants-search-context";
import { SUGGESTED_FILTER_LABELS } from "@/features/restaurants/suggested-filter-option";
import type { SuggestedFilterOption } from "@/models/restaurants/suggested-filter-option";
import { formatTime12Hour } from "@/utils/opening-hours/format-time";
import { CheckboxItem } from "../sub-components/checkbox-item";
import { FilterSection } from "../sub-components/filter-section";

type SuggestedOptions =
  | { id: "open-now"; label: string }
  | { id: SuggestedFilterOption; label: string; description?: string };

const BASE_SUGGESTED_OPTIONS: readonly SuggestedOptions[] = [
  { id: "open-now", label: "Open Now" },
  { id: "reservations", label: SUGGESTED_FILTER_LABELS.reservations },
  {
    id: "online-waitlist",
    label: SUGGESTED_FILTER_LABELS["online-waitlist"],
    description: "Restaurants that offer their waitlist on Deld"
  },
  { id: "delivery", label: SUGGESTED_FILTER_LABELS.delivery },
  { id: "takeout", label: SUGGESTED_FILTER_LABELS.takeout },
  { id: "dinner", label: SUGGESTED_FILTER_LABELS.dinner }
] as const;

export function SuggestedFilter() {
  const { params, actions } = useRestaurantsSearch();
  const selectedSuggestions = params.suggested;
  const [currentTime, setCurrentTime] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60_000);

    return () => clearInterval(interval);
  }, []);

  const getCurrentTimeFormatted = () => {
    const hours = String(currentTime.getHours()).padStart(2, "0");
    const minutes = String(currentTime.getMinutes()).padStart(2, "0");
    return formatTime12Hour(`${hours}:${minutes}`);
  };

  const handleCheckedChange = (id: string, checked: boolean) => {
    if (id === "open-now") {
      actions.setOpenNow(checked);
      return;
    }

    const nextSelected =
      checked ?
        [...selectedSuggestions, id as SuggestedFilterOption]
      : selectedSuggestions.filter((item) => item !== id);

    actions.setSuggested(nextSelected);
  };

  return (
    <FilterSection title="Suggested">
      <div className="flex flex-col gap-1.5">
        {BASE_SUGGESTED_OPTIONS.map((option) => {
          const isOpenNow = option.id === "open-now";
          const isChecked =
            isOpenNow ? params.openNow : selectedSuggestions.includes(option.id as SuggestedFilterOption);
          const time = isOpenNow ? getCurrentTimeFormatted() : undefined;

          return (
            <CheckboxItem
              key={option.id}
              id={option.id}
              label={option.label}
              time={time}
              checked={isChecked}
              onCheckedChange={(checked: boolean) => handleCheckedChange(option.id, checked)}
              data-testid={`suggested-filter-${option.id}`}
            />
          );
        })}
      </div>
    </FilterSection>
  );
}
