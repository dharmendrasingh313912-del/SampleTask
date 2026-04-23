import assert from "assert";
import { Suspense } from "react";
import { Divider } from "@/components/atoms/divider/divider";
import { MenuSection } from "@/components/organisms/menu-section/menu-section";
import { WhatsTheVibeSection } from "@/components/organisms/whats-the-vibe-section/whats-the-vibe-section";
import { getQueryClient } from "@/config/tanstack-query/get-query-client";
import { searchParamsCache } from "@/features/restaurants/search-params/server";
import type { Restaurant, RestaurantPhotos } from "@/models/restaurants/restaurant";
import { restaurantQueryOptions } from "@/queries/restaurants/details/server-side";
import type { Params } from "@/types/next/params";
import { AmenitiesSection } from "./amenities/amenities-section";
import { LocationAndHoursSection } from "./location-and-hours/location-and-hours-section";
import { QuickActionButtons } from "./quick-actions/quick-action-buttons";
import { ServerSideRecommendBusiness } from "./recommendation/server-side";
import { RecommendedReviewsSection } from "./recommended-reviews/recommended-reviews-section";
import { RelatedSearches } from "./related-searches/related-searches";
import { ReviewsListSectionFallback } from "./reviews-list/reviews-list-section-fallback";
import { ServerSideReviewsListSection } from "./reviews-list/server-side-reviews-list-section";

type LeftPanelProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<Params>;
};

function hasMenuOrFoodPhotos(restaurant: Restaurant): restaurant is Restaurant & { photos: RestaurantPhotos } {
  if (restaurant.photos === null) {
    return false;
  }

  const photos = restaurant.photos;
  return photos.menu.length > 0 || photos.food.length > 0;
}

function hasAnyPhotos(restaurant: Restaurant): restaurant is Restaurant & { photos: RestaurantPhotos } {
  if (restaurant.photos === null) {
    return false;
  }

  const photos = restaurant.photos;
  return photos.general.length > 0 || photos.menu.length > 0 || photos.food.length > 0;
}

export default async function LeftPanel(props: LeftPanelProps) {
  const { id } = await props.params;
  await searchParamsCache.parse(props.searchParams);

  const queryClient = getQueryClient();
  const restaurant = await queryClient.fetchQuery(restaurantQueryOptions(id));
  assert.ok(restaurant, `Restaurant with ID: ${id} not found`);

  return (
    <section className="w-[calc(100%/3*2)]" data-testid="restaurant-left-panel">
      <QuickActionButtons restaurantId={restaurant.id} data-testid="quick-action-buttons" />
      <Divider />
      <ServerSideRecommendBusiness restaurantId={restaurant.id} />
      <Divider />
      {hasMenuOrFoodPhotos(restaurant) && (
        <>
          <MenuSection photos={restaurant.photos} />
          <Divider />
        </>
      )}
      {hasAnyPhotos(restaurant) && (
        <>
          <WhatsTheVibeSection photos={restaurant.photos} />
          <Divider />
        </>
      )}
      <Divider />
      <RelatedSearches cuisines={restaurant.cuisine} />
      <Divider />
      <LocationAndHoursSection location={restaurant.location} hours={restaurant.hours} />
      <Divider />
      <AmenitiesSection features={restaurant.features} />
      <Divider />
      <RecommendedReviewsSection
        restaurantId={restaurant.id}
        restaurantName={restaurant.name}
        rating={restaurant.rating}
        reviewsCount={restaurant.reviewCount}
      />
      <Suspense fallback={<ReviewsListSectionFallback />}>
        <ServerSideReviewsListSection restaurantId={restaurant.id} />
      </Suspense>
    </section>
  );
}
