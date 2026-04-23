import NextImage from "next/image";
import mapPlaceholderImgSrc from "@/assets/map-placeholder.png";

function LocationMapFallback() {
  return (
    <div className="bg-accent relative h-[150px] w-[315px] overflow-hidden" data-testid="location-map-loading">
      <NextImage
        src={mapPlaceholderImgSrc}
        alt="Map placeholder image"
        fill
        priority
        sizes="315w"
        className="absolute inset-0 h-full w-full scale-200 object-cover opacity-15"
      />
    </div>
  );
}

export { LocationMapFallback };
