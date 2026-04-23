"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import assert from "assert";
import { useParams } from "next/navigation";
import { useState } from "react";
import type { RestaurantPhotos } from "@/models/restaurants/restaurant";
import { restaurantQueryOptions } from "@/queries/restaurants/details/hybrid";
import { DialogHeader } from "./dialog-header";
import { DialogTabs } from "./dialog-tabs";
import { PhotosGrid } from "./photos-grid";

type PhotosGalleryProps = {
  onPhotoSelect?: (photo: { category: string; photoIndex: number }) => void;
};

function PhotosGallery({ onPhotoSelect }: PhotosGalleryProps) {
  const params = useParams();
  const restaurantId = params["id"] as string;

  const { data: restaurant } = useSuspenseQuery(restaurantQueryOptions(restaurantId));
  assert(restaurant, "Restaurant data must be present in cache");
  assert(restaurant.photos, "Restaurant photos must be present");

  const photos = restaurant.photos;
  const photoCategories = Object.keys(photos) as Array<keyof RestaurantPhotos>;

  // Filter out empty categories and format them
  const tabs = photoCategories
    .filter((category) => {
      const categoryPhotos = photos[category];
      return Array.isArray(categoryPhotos) && categoryPhotos.length > 0;
    })
    .map((category) => {
      const categoryPhotos = photos[category];
      const photoCount = Array.isArray(categoryPhotos) ? categoryPhotos.length : 0;
      const label = category.charAt(0).toUpperCase() + category.slice(1);
      return {
        key: category,
        label: label,
        count: photoCount,
        text: `${label} (${photoCount})`
      };
    });

  const [selectedTab, setSelectedTab] = useState<string>(tabs[0]?.key || "general");

  // Get photos for selected category
  const selectedPhotos = photos[selectedTab as keyof RestaurantPhotos] || [];

  return (
    <div className="flex flex-col">
      {/* Sticky header and tabs container */}
      <div className="bg-background sticky top-0 z-10" style={{ boxShadow: "rgba(0, 0, 0, 0.15) 0px 0px 18px" }}>
        <DialogHeader restaurantName={restaurant.name} />
        <DialogTabs tabs={tabs} selectedTab={selectedTab} onTabChange={setSelectedTab} />
      </div>

      {/* Photos Grid */}
      <PhotosGrid
        photos={selectedPhotos}
        category={selectedTab}
        onPhotoClick={(photoIndex) => onPhotoSelect?.({ category: selectedTab, photoIndex })}
      />
    </div>
  );
}

export { PhotosGallery };
