import NextImage from "next/image";
import NextLink from "next/link";
import restaurantPhotoPlaceholderImg from "@/assets/restaurant-photo-placeholder.webp";
import type { Restaurant } from "@/models/restaurants/restaurant";
import { getNeighborhood } from "@/utils/restaurants/get-neighborhood";
import { RatingWidget } from "../rating-widget/rating-widget";
import { Chips } from "./chips";
import { InfoLine } from "./info-line";

type RestaurantCardProps = {
  restaurant: Restaurant;
};

function RestaurantCard(props: RestaurantCardProps) {
  const { restaurant } = props;

  const imageUrl = restaurant.photos?.general?.[0] ?? restaurantPhotoPlaceholderImg.src;
  const neighborhood = getNeighborhood(restaurant);

  return (
    <NextLink
      href={`/restaurants/${restaurant.id}`}
      className="group relative flex cursor-pointer gap-4 rounded-lg bg-white p-4 no-underline before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-lg before:opacity-0 before:shadow-[0px_2px_18px_0px_rgba(0,0,0,0.15)] before:transition-opacity before:duration-300 before:content-[''] hover:z-10 hover:before:opacity-100"
      data-testid={`restaurant-card-link-${restaurant.id}`}
    >
      {/* Image */}
      <div className="relative h-[168px] w-[168px] shrink-0 overflow-hidden rounded-lg">
        <NextImage
          src={imageUrl}
          alt={restaurant.name}
          fill
          sizes="168w"
          className="object-cover"
          data-testid="restaurant-card-image"
        />
      </div>

      <div className="text-foreground flex flex-1 flex-col">
        <h3 className="mb-1 text-xl font-extrabold" data-testid="restaurant-name">
          {restaurant.name}
        </h3>

        <RatingWidget rating={restaurant.rating} reviewsCount={restaurant.reviewCount} className="mb-2" />

        <InfoLine
          neighborhood={neighborhood}
          priceRange={restaurant.priceRange}
          hours={restaurant.hours}
          className="mb-2"
        />

        {Array.isArray(restaurant.cuisine) && restaurant.cuisine.length > 0 && (
          <Chips tags={restaurant.cuisine} className="mt-auto" />
        )}
      </div>
    </NextLink>
  );
}

export { RestaurantCard, type RestaurantCardProps };
