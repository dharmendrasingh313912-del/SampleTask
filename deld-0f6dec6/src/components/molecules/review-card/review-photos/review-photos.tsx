import NextImage from "next/image";
import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type ReviewPhotosProps = ComponentProps<"div"> & {
  photos: string[];
};

function ReviewPhotos(props: ReviewPhotosProps) {
  const { photos, className, ...rest } = props;

  const displayPhotos = photos.slice(0, 4);
  const photoCount = displayPhotos.length;

  const getPhotoSize = (count: number): number => {
    if (count === 1 || count === 2) {
      return 300;
    }
    return 174;
  };

  const photoSize = getPhotoSize(photoCount);

  return (
    <div className={cn("flex flex-row gap-6", className)} {...rest}>
      {displayPhotos.map((photo, index) => (
        <div key={index} className="overflow-hidden rounded" style={{ width: photoSize, height: photoSize }}>
          <NextImage
            src={photo}
            alt={`Review photo ${index + 1}`}
            width={photoSize}
            height={photoSize}
            className="h-full w-full object-cover"
            data-testid="review-photo"
          />
        </div>
      ))}
    </div>
  );
}

export { ReviewPhotos, type ReviewPhotosProps };
