import { PhotosStep } from "@/components/organisms/fill-in-details-steps/photos-step/photos-step";

function PhotosPage() {
  return (
    <div className="flex items-start justify-center px-8 pt-12">
      <div className="w-full max-w-2xl">
        <PhotosStep />
      </div>
    </div>
  );
}

export default PhotosPage;
