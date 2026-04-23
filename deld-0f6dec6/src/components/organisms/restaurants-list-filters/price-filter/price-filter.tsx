"use client";

import { Button } from "@/components/atoms/button/button";
import { ButtonGroup } from "@/components/atoms/button-group/button-group";
import { useRestaurantsSearch } from "@/contexts/restaurants-search-context";
import { PRICE_RANGE_VALUES } from "@/features/restaurants/price-range";
import type { PriceRange } from "@/models/restaurants/price-range";
import { cn } from "@/utils/shadcn/cn";
import { FilterSection } from "../sub-components/filter-section";

export function PriceFilter() {
  const { params, actions } = useRestaurantsSearch();
  const selectedPrice = params.price;

  const handlePriceClick = (price: PriceRange) => {
    if (selectedPrice === price) {
      actions.setPrice(null);
    } else {
      actions.setPrice(price);
    }
  };

  return (
    <FilterSection title="Price">
      <ButtonGroup className="m-1 w-full [&>*:first-child]:rounded-l-full [&>*:last-child]:rounded-r-full">
        {PRICE_RANGE_VALUES.map((price) => {
          const isSelected = selectedPrice === price;

          return (
            <Button
              key={price}
              variant="outline"
              size="sm"
              className={cn("flex-1 text-xs font-bold", isSelected && "border-ring-input bg-sky-100")}
              onClick={() => handlePriceClick(price)}
              aria-pressed={isSelected}
              data-testid={`price-filter-${price.length}`}
            >
              {price}
            </Button>
          );
        })}
      </ButtonGroup>
    </FilterSection>
  );
}
