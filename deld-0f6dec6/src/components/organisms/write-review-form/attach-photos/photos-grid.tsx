import { Camera, Trash2 } from "lucide-react";
import NextImage from "next/image";
import type { ChangeEvent, MouseEvent, RefObject } from "react";
import type { Photo } from "../types";
import { MAX_PHOTOS as DEFAULT_MAX_PHOTOS } from "./constants";

type PhotosGridProps = {
  photos: Photo[];
  onFileChange: (e: ChangeEvent<HTMLInputElement>) => void;
  fileInputRef: RefObject<HTMLInputElement | null>;
  onPhotoRemove?: (index: number) => void;
  maxPhotos?: number;
};

function PhotosGrid({
  photos,
  onFileChange,
  fileInputRef,
  onPhotoRemove,
  maxPhotos = DEFAULT_MAX_PHOTOS
}: PhotosGridProps) {
  const isLimitReached = photos.length >= maxPhotos;

  const handleDropzoneClick = () => {
    fileInputRef.current?.click();
  };

  const handlePhotoRemove = (index: number, e: MouseEvent) => {
    e.stopPropagation();
    onPhotoRemove?.(index);
  };

  const getPhotoUrl = (photo: Photo): string => {
    return photo.type === "file" ? URL.createObjectURL(photo.file) : photo.url;
  };

  return (
    <>
      <div className="flex flex-row flex-wrap gap-3">
        {photos.length < maxPhotos && (
          <div
            onClick={handleDropzoneClick}
            className="flex h-[110px] w-[110px] cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-neutral-300 text-neutral-700"
          >
            <Camera size={24} className="text-inherit" />
          </div>
        )}
        {photos.map((photo, index) => (
          <div key={index} className="group relative h-[110px] w-[110px] overflow-hidden rounded-lg">
            <NextImage
              src={getPhotoUrl(photo)}
              alt={`Upload ${index + 1}`}
              width={110}
              height={110}
              className="h-full w-full object-cover"
            />
            <div
              onClick={(e) => handlePhotoRemove(index, e)}
              className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/50 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 transition-colors hover:bg-white/30">
                <Trash2 size={24} className="text-white" />
              </div>
            </div>
          </div>
        ))}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,video/*"
          multiple
          onChange={onFileChange}
          className="hidden"
        />
      </div>
      {isLimitReached && (
        <p className="text-destructive mt-2 text-sm font-medium">Maximum of {maxPhotos} photos reached.</p>
      )}
    </>
  );
}

export { PhotosGrid, type PhotosGridProps };
