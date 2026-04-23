import NextImage from "next/image";
import restaurantPhotoPlaceholderImg from "@/assets/restaurant-photo-placeholder.webp";
import type { Restaurant } from "@/models/restaurants/restaurant";
import { RatingWidget } from "../../../../molecules/rating-widget/rating-widget";

type MarkerTooltipContentProps = {
  restaurant: Restaurant;
};

function MarkerTooltipContent(props: MarkerTooltipContentProps) {
  const { restaurant } = props;

  const imageUrl = restaurant.photos?.general?.[0] ?? restaurantPhotoPlaceholderImg.src;

  return (
    <div className="flex w-full min-w-0 flex-col">
      <NextImage
        src={imageUrl}
        width={241}
        height={(241 / 3) * 2}
        alt={restaurant.name}
        placeholder="blur"
        blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQxIiBoZWlnaHQ9IjE2MSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjQxIiBoZWlnaHQ9IjE2MSIgZmlsbD0iI2UyZThmMCIvPjwvc3ZnPg=="
        className="mb-1.5 h-[calc(241px/3*2)] w-full rounded-lg object-cover"
      />

      <h6 className="font-secondary mb-1.5 text-lg font-bold text-wrap break-words">{restaurant.name}</h6>

      <RatingWidget rating={restaurant.rating} reviewsCount={restaurant.reviewCount} />
    </div>
  );
}

export { MarkerTooltipContent, type MarkerTooltipContentProps };
