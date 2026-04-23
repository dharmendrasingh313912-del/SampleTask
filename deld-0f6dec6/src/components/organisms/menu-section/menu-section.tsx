import { ChevronRight, SquareArrowOutUpRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/atoms/button/button";
import type { RestaurantPhotos } from "@/models/restaurants/restaurant";
import { MenuCarousel } from "./menu-carousel";

type MenuSectionProps = {
  photos: RestaurantPhotos;
};

export async function MenuSection({ photos }: MenuSectionProps) {
  return (
    <div className="my-8 flex flex-col">
      <div className="mb-4 flex flex-row items-center justify-between">
        <h3 className="font-secondary text-2xl font-bold">Menu</h3>
        <Button variant="link" size="sm" asChild>
          <Link href="#" className="text-foreground text-base font-bold">
            <span className="flex flex-row items-center gap-2 leading-none">
              <span>View full menu</span>
              <ChevronRight className="mt-px size-4" />
            </span>
          </Link>
        </Button>
      </div>

      <MenuCarousel photos={photos} className="mb-6" />

      <Button variant="outline" size="lg" className="font-secondary h-11 self-start text-base font-medium" asChild>
        <Link href="#" className="text-foreground flex flex-row items-center gap-2">
          <SquareArrowOutUpRight className="size-6" />
          Website menu
        </Link>
      </Button>
    </div>
  );
}
