import { ImageIcon } from "lucide-react";
import NextImage from "next/image";
import NextLink from "next/link";
import { Button } from "@/components/atoms/button/button";
import { EditBasicInfoDialog } from "@/components/organisms/edit-basic-info-dialog/edit-basic-info-dialog";

type BusinessPhotosSectionProps = {
  photos: string[];
  businessName: string;
  businessPhone: string;
  businessWebsite?: string;
  businessMenuLink?: string;
};

function BusinessPhotosSection({
  photos,
  businessName,
  businessPhone,
  businessWebsite,
  businessMenuLink
}: BusinessPhotosSectionProps) {
  const firstPhoto = photos[0];
  const secondPhoto = photos[1];

  return (
    <div className="relative mt-6 flex" data-testid="business-photos-section">
      {/* First Photo - 65% width */}
      <div className="relative h-[400px] w-[65%] overflow-hidden bg-gray-200">
        {firstPhoto ?
          <NextImage
            src={firstPhoto}
            alt="Business photo 1"
            width={1200}
            height={400}
            className="h-full w-full object-cover"
            data-testid="business-photo-main"
          />
        : <div className="flex h-full w-full items-center justify-center" data-testid="business-photo-main-empty">
            <ImageIcon className="h-16 w-16 text-gray-400" />
          </div>
        }
        <div className="absolute bottom-8 left-4 flex items-center gap-3">
          <h2 className="text-5xl font-bold text-white drop-shadow-lg" data-testid="business-name">
            {businessName}
          </h2>
          <EditBasicInfoDialog
            businessName={businessName}
            phone={businessPhone}
            website={businessWebsite}
            menuLink={businessMenuLink}
            trigger={
              <Button variant="outline" size="sm" className="bg-white" data-testid="edit-basic-info-button">
                Edit
              </Button>
            }
          />
        </div>
      </div>

      <div className="h-[400px] w-[35%] overflow-hidden bg-gray-200">
        {secondPhoto ?
          <NextImage
            src={secondPhoto}
            alt="Business photo 2"
            width={600}
            height={400}
            className="h-full w-full object-cover"
            data-testid="business-photo-secondary"
          />
        : <div className="flex h-full w-full items-center justify-center" data-testid="business-photo-secondary-empty">
            <ImageIcon className="h-12 w-12 text-gray-400" />
          </div>
        }
      </div>

      <div className="absolute right-4 bottom-4">
        <Button variant="outline" size="md" className="bg-white" asChild data-testid="see-all-photos-button">
          <NextLink href="/biz/dashboard/fill-in-details/photos">See all photos</NextLink>
        </Button>
      </div>
    </div>
  );
}

export { BusinessPhotosSection };
