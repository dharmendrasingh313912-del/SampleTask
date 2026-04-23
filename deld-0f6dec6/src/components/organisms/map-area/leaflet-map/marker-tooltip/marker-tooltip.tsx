"use client";
import { useSuspenseQuery } from "@tanstack/react-query";
import assert from "assert";
import { Suspense } from "react";
import { Tooltip } from "react-leaflet";
import { restaurantQueryOptions } from "@/queries/restaurants/details/client-side";
import styles from "../leaflet-map-styles.module.css";
import { MarkerTooltipContent } from "./marker-tooltip-content";
import { MarkerTooltipContentFallback } from "./marker-tooltip-content-fallback";

type MarkerTooltipProviderProps = {
  restaurantId: string;
};

function RestaurantProvider(props: MarkerTooltipProviderProps) {
  const { restaurantId } = props;
  const { data: restaurant } = useSuspenseQuery(restaurantQueryOptions(restaurantId));
  assert.ok(restaurant, `Restaurant identified by ID: ${restaurantId} not found.`);

  return <MarkerTooltipContent restaurant={restaurant} />;
}

function MarkerTooltip(props: MarkerTooltipProviderProps) {
  return (
    <Tooltip direction="top" offset={[4, 27]} opacity={1} className={styles["tooltip"]}>
      <Suspense fallback={<MarkerTooltipContentFallback />}>
        <RestaurantProvider {...props} />
      </Suspense>
    </Tooltip>
  );
}

export { MarkerTooltip, type MarkerTooltipProviderProps };
