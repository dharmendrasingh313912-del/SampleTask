import type { Restaurant } from "@/models/restaurants/restaurant";
import { RatingWidget } from "../../molecules/rating-widget/rating-widget";
import { InfoLine } from "./info-line";

type CarouselOverlayProps = {
  restaurant: Restaurant;
};

function CarouselOverlay(props: CarouselOverlayProps) {
  const { restaurant } = props;

  return (
    <div className="absolute inset-0 z-40 mx-auto flex h-full max-w-[1280px] flex-col justify-end px-16 py-10">
      <div className="flex flex-col">
        <h1 className="font-secondary mb-2 text-5xl leading-[54px] font-bold text-white">{restaurant.name}</h1>
        <RatingWidget
          rating={restaurant.rating}
          reviewsCount={restaurant.reviewCount}
          size="large"
          variant="light"
          className="mb-4"
        />
        <InfoLine restaurant={restaurant} />
      </div>
    </div>
  );
}

export { CarouselOverlay, type CarouselOverlayProps };
