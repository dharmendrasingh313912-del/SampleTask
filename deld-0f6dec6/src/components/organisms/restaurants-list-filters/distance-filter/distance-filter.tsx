"use client";

import { RadioGroup } from "@/components/atoms/radio-group/radio-group";
import { RadioGroupItem } from "@/components/atoms/radio-group/radio-group-item";
import { useRestaurantsSearch } from "@/contexts/restaurants-search-context";
import type { DistanceFilterOption } from "@/models/restaurants/distance-filter-option";
import { FilterSection } from "../sub-components/filter-section";
import { DISTANCE_FILTER_OPTIONS } from "./distance-filter-options";

export function DistanceFilter() {
  const { params, actions } = useRestaurantsSearch();
  const selectedDistance = params.distance;

  const handleDistanceChange = (value: string) => {
    const distanceValue = value as DistanceFilterOption;
    // Toggle behavior: click again to deselect.
    if (selectedDistance === distanceValue) {
      actions.setDistance(null);
    } else {
      actions.setDistance(distanceValue);
    }
  };

  return (
    <FilterSection title="Distance">
      <RadioGroup
        value={selectedDistance ?? ""}
        onValueChange={handleDistanceChange}
        className="gap-1.5"
        data-testid="distance-filter"
      >
        {DISTANCE_FILTER_OPTIONS.map((option) => (
          <div key={option.id} className="flex flex-row gap-2">
            <RadioGroupItem value={option.id} id={option.id} data-testid={`distance-filter-${option.id}`} />
            <label
              htmlFor={option.id}
              className="cursor-pointer text-sm font-medium"
              data-testid={`distance-filter-${option.id}-label`}
            >
              {option.label}
            </label>
          </div>
        ))}
      </RadioGroup>
    </FilterSection>
  );
}
