"use client";

import { useState } from "react";
import { Button } from "@/components/atoms/button/button";
import { Collapsible } from "@/components/atoms/collapsible/collapsible";
import { CollapsibleContent } from "@/components/atoms/collapsible/collapsible-content";
import { CollapsibleTrigger } from "@/components/atoms/collapsible/collapsible-trigger";
import { amenityConfig } from "./amenity-config";
import { AmenityItem, AmenityItemIcon, AmenityItemText } from "./amenity-item";
import { HealthScoreAmenityItem } from "./custom-amenities";

type AmenitiesSectionProps = {
  features: Record<string, boolean>;
};

function AmenitiesSection({ features }: AmenitiesSectionProps) {
  const [open, setOpen] = useState(false);
  const activeAmenities = Object.keys(amenityConfig).filter((key) => features[key]);
  const visibleAmenities = activeAmenities.slice(0, 3);
  const hiddenAmenities = activeAmenities.slice(3);
  const hasMoreAmenities = hiddenAmenities.length > 0;

  return (
    <div>
      <div className="my-8 flex flex-col" data-testid="amenities-section">
        <h2 className="font-secondary mb-6 text-[28px] font-bold">Amenities and More</h2>
        <Collapsible open={open} onOpenChange={setOpen}>
          <div className="flex flex-row flex-wrap gap-y-4">
            <HealthScoreAmenityItem />
            {visibleAmenities.map((amenityKey) => {
              const config = amenityConfig[amenityKey];
              if (!config) return null;

              const Icon = config.icon;
              return (
                <AmenityItem
                  key={amenityKey}
                  data-testid={`amenity-item-${amenityKey}`}
                  icon={
                    <AmenityItemIcon asChild>
                      <Icon />
                    </AmenityItemIcon>
                  }
                  text={<AmenityItemText>{config.displayName}</AmenityItemText>}
                />
              );
            })}
            <CollapsibleContent className="contents">
              {hiddenAmenities.map((amenityKey) => {
                const config = amenityConfig[amenityKey];
                if (!config) return null;

                const Icon = config.icon;
                return (
                  <AmenityItem
                    key={amenityKey}
                    data-testid={`amenity-item-${amenityKey}`}
                    icon={
                      <AmenityItemIcon asChild>
                        <Icon />
                      </AmenityItemIcon>
                    }
                    text={<AmenityItemText>{config.displayName}</AmenityItemText>}
                  />
                );
              })}
            </CollapsibleContent>
          </div>
          {hasMoreAmenities && (
            <CollapsibleTrigger asChild>
              <Button
                variant="outline"
                size="xl"
                className="text-foreground mt-6 font-semibold"
                data-testid="amenities-show-more-button"
              >
                {open ? "Show less" : `${hiddenAmenities.length} more Attributes`}
              </Button>
            </CollapsibleTrigger>
          )}
        </Collapsible>
      </div>
    </div>
  );
}

export { AmenitiesSection, type AmenitiesSectionProps };
