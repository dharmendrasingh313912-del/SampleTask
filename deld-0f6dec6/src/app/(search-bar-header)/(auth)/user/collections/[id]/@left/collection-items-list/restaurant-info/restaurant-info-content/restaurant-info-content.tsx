import { Bookmark } from "lucide-react";
import NextImage from "next/image";
import NextLink from "next/link";
import restaurantPhotoPlaceholderImg from "@/assets/restaurant-photo-placeholder.webp";
import { RatingWidget } from "@/components/molecules/rating-widget/rating-widget";
import type { Restaurant } from "@/models/restaurants/restaurant";
import { InfoLine } from "./info-line";

type RestaurantInfoContentProps = {
  restaurant: Restaurant;
  onBookmarkClick: () => void;
};

function RestaurantInfoContent({ restaurant, onBookmarkClick }: RestaurantInfoContentProps) {
  const imageUrl = restaurant.photos?.general?.[0] ?? restaurantPhotoPlaceholderImg.src;
  const city = restaurant.location.address?.city;
  const state = restaurant.location.address?.state;
  const locationText = city && state ? `${city}, ${state}` : city || state;

  return (
    <>
      <div className="flex flex-row gap-3">
        <div className="relative size-[90px] shrink-0 overflow-hidden rounded-lg">
          <NextImage
            src={imageUrl}
            alt={restaurant.name}
            fill
            sizes="90px"
            className="object-cover"
            data-testid="restaurant-info-image"
          />
        </div>

        <div className="flex flex-col">
          <NextLink
            href={`/restaurants/${restaurant.id}`}
            className="text-link mb-1.5 text-sm leading-[18px] font-bold hover:underline"
            data-testid="restaurant-info-name"
          >
            {restaurant.name}
          </NextLink>

          <RatingWidget
            rating={restaurant.rating}
            reviewsCount={restaurant.reviewCount}
            size="small"
            averageScore={false}
            className="mb-1.5"
          />

          <InfoLine priceRange={restaurant.priceRange} cuisine={restaurant.cuisine} />

          {locationText && (
            <p className="text-xs leading-4.5 text-gray-800" data-testid="restaurant-info-location">
              {locationText}
            </p>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={onBookmarkClick}
        className="text-primary hover:text-primary-dark flex cursor-pointer items-center transition-colors"
        data-testid="restaurant-info-bookmark-button"
        aria-label="Manage collections"
      >
        <Bookmark className="size-[30px] fill-current" />
      </button>
    </>
  );
}

export { RestaurantInfoContent, type RestaurantInfoContentProps };
