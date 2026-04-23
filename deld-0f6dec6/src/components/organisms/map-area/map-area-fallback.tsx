import NextImage from "next/image";
import mapPlaceholderImgSrc from "@/assets/map-placeholder.png";
import { MapAreaRoot, MapAreaStickyPanel } from "./sub-components";

function MapAreaFallbackImage() {
  return (
    <div className="relative h-full w-full">
      <NextImage
        src={mapPlaceholderImgSrc}
        alt="Map placeholder image"
        fill
        priority
        sizes="calc(100vw - 968px)"
        className="absolute inset-0 h-full w-full object-cover opacity-15"
      />
    </div>
  );
}

function MapAreaFallback() {
  return (
    <MapAreaRoot>
      <MapAreaStickyPanel>
        <MapAreaFallbackImage />
      </MapAreaStickyPanel>
    </MapAreaRoot>
  );
}

export { MapAreaFallback, MapAreaFallbackImage };
