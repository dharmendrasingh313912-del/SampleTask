"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import assert from "assert";
import { useParams } from "next/navigation";
import type { RestaurantPhotos } from "@/models/restaurants/restaurant";
import { restaurantQueryOptions } from "@/queries/restaurants/details/hybrid";
import { InfoBox } from "./info-box/info-box";
import { PhotoBox } from "./photo-box/photo-box";

type PhotoPreviewProps = {
  category: string;
  initialPhotoIndex: number;
  onBack?: () => void;
};

function PhotoPreview({ category, initialPhotoIndex, onBack }: PhotoPreviewProps) {
  const params = useParams();
  const restaurantId = params["id"] as string;

  const { data: restaurant } = useSuspenseQuery(restaurantQueryOptions(restaurantId));
  assert(restaurant, "Restaurant data must be present in cache");
  assert(restaurant.photos, "Restaurant photos must be present");

  const photos = restaurant.photos[category as keyof RestaurantPhotos] || [];

  return (
    <div className="flex h-full w-full flex-row">
      <PhotoBox photos={photos} category={category} initialPhotoIndex={initialPhotoIndex} onBack={onBack} />
      <InfoBox restaurantName={restaurant.name} category={category} />
    </div>
  );
}

export { PhotoPreview, type PhotoPreviewProps };
