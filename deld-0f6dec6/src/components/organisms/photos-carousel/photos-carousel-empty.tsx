import NextImage from "next/image";
import placeholderImage from "@/assets/restaurant-photo-placeholder.webp";
import type { Restaurant } from "@/models/restaurants/restaurant";
import { CarouselOverlay } from "./carousel-overlay";

type PhotosCarouselEmptyProps = {
  restaurant: Restaurant;
};

function PhotosCarouselEmpty(props: PhotosCarouselEmptyProps) {
  const { restaurant } = props;

  return (
    <div className="relative h-[426px] w-full after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(180deg,#0000_31.42%,#000)] after:content-['']">
      <NextImage src={placeholderImage} alt="Restaurant cover image" fill className="object-cover" />
      <CarouselOverlay restaurant={restaurant} />
    </div>
  );
}

export { PhotosCarouselEmpty, type PhotosCarouselEmptyProps };
