import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { PhotosCarousel } from "@/components/organisms/photos-carousel/photos-carousel";
import { PhotosCarouselEmpty } from "@/components/organisms/photos-carousel/photos-carousel-empty";
import { getQueryClient } from "@/config/tanstack-query/get-query-client";
import { restaurantQueryOptions } from "@/queries/restaurants/details/server-side";
import { findRestaurant } from "@/services/restaurants/find-restaurant";

type RestaurantDetailsPageProps = {
  params: Promise<{ id: string }>;
  left: ReactNode;
  right: ReactNode;
};

export async function generateMetadata(props: RestaurantDetailsPageProps): Promise<Metadata> {
  const { id } = await props.params;

  const restaurant = await findRestaurant.cached(id);

  if (!restaurant) {
    return {
      title: "Restaurant Not Found - Deld"
    };
  }

  return {
    title: `${restaurant.name} - Deld`
  };
}

async function RestaurantDetailsPageLayout(props: RestaurantDetailsPageProps) {
  const { id } = await props.params;

  const queryClient = getQueryClient();
  const restaurant = await queryClient.fetchQuery(restaurantQueryOptions(id));

  if (!restaurant) {
    notFound();
  }

  const generalPhotos = restaurant.photos?.general ?? null;

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div>
        {generalPhotos && generalPhotos.length > 0 ?
          <PhotosCarousel photos={generalPhotos} restaurant={restaurant} />
        : <PhotosCarouselEmpty restaurant={restaurant} />}
        <div className="mx-auto flex max-w-[1144px] gap-8 py-6">
          {props.left}
          {props.right}
        </div>
      </div>
    </HydrationBoundary>
  );
}

export default RestaurantDetailsPageLayout;
