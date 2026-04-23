"use client";

import { Pencil } from "lucide-react";
import dynamic from "next/dynamic";
import type { CSSProperties } from "react";
import { Button } from "@/components/atoms/button/button";
import { HEADER_HEIGHT } from "@/config/ui/header";
import type { RestaurantLocation } from "@/models/restaurants/restaurant";
import type { HoursData } from "@/utils/opening-hours/get-opening-status";
import { AddressBlock } from "./address-block";
import { LocationMapFallback } from "./location-map-fallback";
import { OpeningHoursBlock } from "./opening-hours-block";

const LocationMap = dynamic(() => import("./location-map").then((mod) => ({ default: mod.default })), {
  ssr: false,
  loading: LocationMapFallback
});

type LocationAndHoursSectionProps = {
  location: RestaurantLocation;
  hours: HoursData;
};

function LocationAndHoursSection({ location, hours }: LocationAndHoursSectionProps) {
  const address = location.address;

  return (
    <section
      id="location-hours"
      className="my-8 flex scroll-mt-[calc(var(--header-height)+32px)] flex-col gap-6"
      style={
        {
          "--header-height": `${HEADER_HEIGHT}px`
        } as CSSProperties
      }
      data-testid="location-hours-section"
    >
      <div className="flex flex-row items-center justify-between gap-8">
        <h2 className="font-secondary text-xl font-bold">Location & Hours</h2>

        <Button variant="link" size="sm" asChild>
          <a href="#" className="text-foreground flex flex-row gap-2" data-testid="suggest-edit-link">
            <span className="text-base font-bold">Suggest an edit</span>
            <Pencil className="size-6" />
          </a>
        </Button>
      </div>

      <div className="flex flex-row gap-8">
        {address && (
          <div className="flex w-[315px] flex-col gap-6">
            {process.env.NEXT_PUBLIC_OFFLINE_MODE ?
              <LocationMapFallback />
            : <LocationMap coordinates={location.coordinates} data-testid="location-map" />}

            <AddressBlock location={location} />
          </div>
        )}

        <OpeningHoursBlock hours={hours} className="flex-1" />
      </div>
    </section>
  );
}

export { LocationAndHoursSection, type LocationAndHoursSectionProps };
