"use client";

import { X } from "lucide-react";
import { useState } from "react";
import { Dialog } from "@/components/atoms/dialog/dialog";
import { DialogContent } from "@/components/atoms/dialog/dialog-content";
import { DialogDescription } from "@/components/atoms/dialog/dialog-description";
import { PhotoPreview } from "./photo-preview/photo-preview";
import { PhotosGallery } from "./photos-gallery/photos-gallery";

type VibePhotoDialogProps = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

type SelectedPhoto = {
  category: string;
  photoIndex: number;
} | null;

function VibePhotoDialog(props: VibePhotoDialogProps) {
  const { open, onOpenChange } = props;
  const [selectedPhoto, setSelectedPhoto] = useState<SelectedPhoto>(null);

  const handleDialogChange = (newOpen: boolean) => {
    if (!newOpen) {
      setSelectedPhoto(null); // Reset when closing
    }
    onOpenChange?.(newOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleDialogChange}>
      <DialogContent
        className="mt-4 flex h-[calc(100vh-48px-32px)] w-full max-w-[calc(100vw-24px)] flex-row border-0 bg-transparent p-0 sm:max-w-[min(1872px,calc(100vw-48px))]"
        data-testid="vibe-photo-dialog"
        showCloseButton={false}
      >
        <DialogDescription className="sr-only">Restaurant vibe photo gallery dialog</DialogDescription>
        <button
          onClick={() => onOpenChange?.(false)}
          className="absolute -top-2 right-2 z-10 flex cursor-pointer flex-row items-center gap-2 text-white"
          style={{
            transform: "translateY(-100%)"
          }}
          data-testid="vibe-photo-dialog-close"
        >
          <span className="text-base leading-6 font-bold">Close</span>
          <X className="h-6 w-6" />
        </button>
        <div className="bg-background h-full w-full flex-1 overflow-hidden rounded-[8px]">
          {selectedPhoto ?
            <PhotoPreview
              category={selectedPhoto.category}
              initialPhotoIndex={selectedPhoto.photoIndex}
              onBack={() => setSelectedPhoto(null)}
            />
          : <PhotosGallery onPhotoSelect={setSelectedPhoto} />}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export { VibePhotoDialog, type VibePhotoDialogProps };
