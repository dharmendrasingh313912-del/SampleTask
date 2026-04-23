"use client";

import { useState } from "react";
import { DialogTrigger } from "@/components/atoms/dialog/dialog-trigger";
import { useRestaurantsSearch } from "@/contexts/restaurants-search-context";
import { FEATURE_FILTER_OPTIONS, FEATURE_FILTER_VALUES } from "@/features/restaurants/feature-filter-option";
import type { FeatureFilterOption } from "@/models/restaurants/feature-filter-option";
import { AllOptionsDialog } from "../../all-options-dialog/all-options-dialog";
import { CheckboxItem } from "../sub-components/checkbox-item";
import { FilterSection } from "../sub-components/filter-section";
import { SeeAllButton } from "../sub-components/see-all-button";
import { toggleFilterOption } from "../utils/toggle-filter-option";
import { useHandyOptions } from "../utils/use-handy-options";

type ClientSideFeaturesFilterProps = {
  popularFeatures: readonly FeatureFilterOption[];
};

function ClientSideFeaturesFilter({ popularFeatures }: ClientSideFeaturesFilterProps) {
  const { params, actions } = useRestaurantsSearch();
  const selectedFeatures = params.features;
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handyOptions = useHandyOptions({ selectedOptions: selectedFeatures, popularOptions: popularFeatures });

  const handleFeatureToggle = (feature: FeatureFilterOption, checked: boolean) => {
    const nextSelected =
      checked ? toggleFilterOption(selectedFeatures, feature) : selectedFeatures.filter((item) => item !== feature);

    actions.setFeatures(nextSelected);
  };

  return (
    <FilterSection title="Features">
      <div className="flex flex-col gap-1.5">
        {handyOptions.map((feature) => {
          const isChecked = selectedFeatures.includes(feature);
          const label = FEATURE_FILTER_OPTIONS[feature];

          return (
            <CheckboxItem
              key={feature}
              id={feature}
              label={label}
              checked={isChecked}
              onCheckedChange={(checked) => handleFeatureToggle(feature, checked as boolean)}
              data-testid={`feature-filter-${feature}`}
            />
          );
        })}
      </div>

      <AllOptionsDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        options={FEATURE_FILTER_VALUES.map((id) => ({
          id,
          label: FEATURE_FILTER_OPTIONS[id]
        }))}
        selectedOptions={selectedFeatures}
        onApply={(selected) => actions.setFeatures(selected)}
        columns={2}
        data-testid="feature-all-options-dialog"
      >
        <DialogTrigger asChild>
          <SeeAllButton />
        </DialogTrigger>
      </AllOptionsDialog>
    </FilterSection>
  );
}

export { ClientSideFeaturesFilter, type ClientSideFeaturesFilterProps };
