"use client";

import { useState } from "react";
import { DialogTrigger } from "@/components/atoms/dialog/dialog-trigger";
import { Pill } from "@/components/atoms/pill/pill";
import { useRestaurantsSearch } from "@/contexts/restaurants-search-context";
import { CATEGORY_SLUGS, getCusineDisplayName } from "@/features/restaurants/category-filter-option";
import type { CategorySlug } from "@/models/restaurants/category-slug";
import { AllOptionsDialog } from "../../all-options-dialog/all-options-dialog";
import { FilterSection } from "../sub-components/filter-section";
import { SeeAllButton } from "../sub-components/see-all-button";
import { toggleFilterOption } from "../utils/toggle-filter-option";
import { useHandyOptions } from "../utils/use-handy-options";

type ClientSideCategoryFilterProps = {
  popularCategories: readonly CategorySlug[];
};

function ClientSideCategoryFilter({ popularCategories }: ClientSideCategoryFilterProps) {
  const { params, actions } = useRestaurantsSearch();
  const selectedCategories = params.categories;
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handyOptions = useHandyOptions({ selectedOptions: selectedCategories, popularOptions: popularCategories });

  const handleCategoryToggle = (category: CategorySlug) => {
    const nextSelected = toggleFilterOption(selectedCategories, category);
    actions.setCategories(nextSelected);
  };

  return (
    <FilterSection title="Category">
      <div className="mb-1 flex flex-row flex-wrap gap-2">
        {handyOptions.map((categorySlug: CategorySlug) => {
          const isActive = selectedCategories.includes(categorySlug);
          const label = getCusineDisplayName(categorySlug);

          return (
            <Pill
              key={categorySlug}
              active={isActive}
              onClick={() => handleCategoryToggle(categorySlug)}
              data-testid={`category-filter-${categorySlug}`}
              aria-pressed={isActive}
            >
              {label}
            </Pill>
          );
        })}
      </div>

      <AllOptionsDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        options={CATEGORY_SLUGS.map((categorySlug: CategorySlug) => ({
          id: categorySlug,
          label: getCusineDisplayName(categorySlug)
        }))}
        selectedOptions={selectedCategories}
        onApply={(selected) => actions.setCategories(selected)}
        columns={4}
        data-testid="category-all-options-dialog"
      >
        <DialogTrigger asChild>
          <SeeAllButton />
        </DialogTrigger>
      </AllOptionsDialog>
    </FilterSection>
  );
}

export { ClientSideCategoryFilter, type ClientSideCategoryFilterProps };
