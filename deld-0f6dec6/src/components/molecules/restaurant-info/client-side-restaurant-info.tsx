"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import assert from "assert";
import NextImage from "next/image";
import type { ComponentProps } from "react";
import restaurantPhotoPlaceholderImg from "@/assets/restaurant-photo-placeholder.webp";
import { restaurantQueryOptions } from "@/queries/restaurants/details/hybrid";
import { getNeighborhood } from "@/utils/restaurants/get-neighborhood";
import { cn } from "@/utils/shadcn/cn";

type ClientSideRestaurantInfoProps = ComponentProps<"div"> & {
  restaurantId: string;
  size?: "base" | "large";
  cuisine?: boolean;
  location?: boolean;
};

function ClientSideRestaurantInfo(props: ClientSideRestaurantInfoProps) {
  const { restaurantId, size = "base", cuisine = false, location = false, className, ...rest } = props;
  const { data: restaurant } = useSuspenseQuery(restaurantQueryOptions(restaurantId));
  assert.ok(restaurant, `Rendering RestaurantInfo for non-existing Restaurant ID:${restaurantId}`);

  const imageUrl = restaurant.photos?.general?.[0] ?? restaurantPhotoPlaceholderImg.src;
  const neighborhood = getNeighborhood(restaurant);
  const city = restaurant.location.address?.city;
  const locationText =
    neighborhood && city && neighborhood !== city ? `${neighborhood}, ${city}` : neighborhood || city;
  const cuisineText = restaurant.cuisine.join(", ");

  return (
    <div
      className={cn("group flex cursor-pointer flex-row gap-3 hover:no-underline", className)}
      data-testid="restaurant-info"
      {...rest}
    >
      <div className={cn("relative shrink-0 overflow-hidden rounded-[8px]", size === "base" ? "size-10" : "size-16")}>
        <NextImage
          src={imageUrl}
          alt={restaurant.name}
          fill
          sizes={size === "base" ? "40px" : "64px"}
          className="object-cover"
          data-testid="restaurant-info-image"
        />
      </div>

      <div className="flex flex-col">
        <h1
          className={cn("text-foreground font-secondary mb-1 text-base leading-6 font-bold group-hover:underline")}
          data-testid="restaurant-info-name"
        >
          {restaurant.name}
        </h1>
        {cuisine && cuisineText && (
          <p className="text-secondary-foreground text-xs leading-4 font-bold" data-testid="restaurant-info-cuisine">
            {cuisineText}
          </p>
        )}
        {location && locationText && (
          <p className="text-secondary-foreground text-xs leading-4 font-medium" data-testid="restaurant-info-location">
            {locationText}
          </p>
        )}
      </div>
    </div>
  );
}

export { ClientSideRestaurantInfo, type ClientSideRestaurantInfoProps };
