import type { ChangeEvent } from "react";
import { useRef } from "react";
import type { Photo } from "../types";
import { MAX_PHOTOS } from "./constants";
import { EmptyDropzone } from "./empty-dropzone";
import { PhotosGrid } from "./photos-grid";

type AttachPhotosProps = {
  photos: Photo[];
  onPhotosChange: (photos: Photo[]) => void;
};

function deduplicateFiles(existingPhotos: Photo[], newFiles: File[]): File[] {
  return newFiles.filter((newFile) => {
    return !existingPhotos.some(
      (photo) =>
        photo.type === "file" &&
        photo.file.name === newFile.name &&
        photo.file.size === newFile.size &&
        photo.file.lastModified === newFile.lastModified
    );
  });
}

function AttachPhotos({ photos, onPhotosChange }: AttachPhotosProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newFiles = Array.from(files);
    const availableSlots = MAX_PHOTOS - photos.length;
    const deduplicatedFiles = deduplicateFiles(photos, newFiles);
    const filesToAdd = deduplicatedFiles.slice(0, availableSlots);

    const newPhotos: Photo[] = filesToAdd.map((file) => ({ type: "file", file }));
    onPhotosChange([...photos, ...newPhotos]);
  };

  const handlePhotoRemove = (index: number) => {
    const updatedPhotos = photos.filter((_, i) => i !== index);
    onPhotosChange(updatedPhotos);
  };

  const hasPhotos = photos.length > 0;

  return (
    <div className="flex flex-col">
      <h2 className="font-secondary mb-2 text-base font-bold">Attach photos and videos</h2>
      {hasPhotos ?
        <PhotosGrid
          photos={photos}
          onFileChange={handleFileChange}
          fileInputRef={fileInputRef}
          onPhotoRemove={handlePhotoRemove}
        />
      : <EmptyDropzone onFileChange={handleFileChange} fileInputRef={fileInputRef} />}
    </div>
  );
}

export { AttachPhotos, type AttachPhotosProps };
