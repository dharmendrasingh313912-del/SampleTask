import type { HTMLAttributes } from "react";
import type { RestaurantPhotos } from "@/models/restaurants/restaurant";
import { cn } from "@/utils/shadcn/cn";
import { CategoryPhotoCarousel } from "./category-photo-carousel";

type WhatsTheVibeSectionProps = HTMLAttributes<HTMLElement> & {
  photos: RestaurantPhotos;
};

function WhatsTheVibeSection({ photos, className, ...props }: WhatsTheVibeSectionProps) {
  const photoCategories = Object.keys(photos) as Array<keyof typeof photos>;

  return (
    <section className={cn("my-8", className)} {...props}>
      <h2 className="font-secondary mb-6 text-[28px] font-bold">What&apos;s the vibe?</h2>

      <div className="flex flex-row gap-6">
        {photoCategories.map((category) => {
          const categoryPhotos = photos[category];
          const photoCount = Array.isArray(categoryPhotos) ? categoryPhotos.length : 0;
          const headline = category.charAt(0).toUpperCase() + category.slice(1);
          const caption = `${photoCount} ${photoCount === 1 ? "photo" : "photos"}`;

          return (
            <div key={category} className="w-[200px]">
              <CategoryPhotoCarousel photos={categoryPhotos} category={category} className="mb-3" />

              <div className="flex flex-col">
                <h3 className="line-clamp-1 text-base font-bold">{headline}</h3>

                <div className="text-secondary-foreground flex flex-row items-center text-sm font-medium">
                  <span className="line-clamp-1">{caption}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export { WhatsTheVibeSection, type WhatsTheVibeSectionProps };
