import { cva, type VariantProps } from "class-variance-authority";
import { Bookmark } from "lucide-react";
import NextImage from "next/image";
import Link from "next/link";
import restaurantPhotoPlaceholder from "@/assets/collection-photo-placeholder.webp";
import type { Collection } from "@/models/collections/collection";

const collectionTileVariants = cva("relative overflow-hidden rounded bg-gray-200", {
  variants: {
    size: {
      large: "mb-4 size-[218px] [--icon-size:30px]",
      mini: "size-[60px] [--icon-size:15px]"
    }
  },
  defaultVariants: {
    size: "large"
  }
});

const collectionTileOverlayVariants = cva(
  "absolute right-0 bottom-0 flex h-1/2 w-1/2 items-center justify-center bg-black/30 text-white",
  {
    variants: {
      size: {
        large: "gap-1.5",
        mini: "gap-0.5"
      }
    },
    defaultVariants: {
      size: "large"
    }
  }
);

const collectionTileCountVariants = cva("font-normal", {
  variants: {
    size: {
      large: "text-2xl",
      mini: "text-xs"
    }
  },
  defaultVariants: {
    size: "large"
  }
});

type CollectionTileProps = {
  collection: Collection;
} & VariantProps<typeof collectionTileVariants>;

function CollectionTile({ collection, size = "large" }: CollectionTileProps) {
  const imageSrc = collection.firstItemImageUrl ?? restaurantPhotoPlaceholder.src;

  return (
    <Link href={`/user/collections/${collection.id}`} className="flex cursor-pointer flex-col no-underline">
      <div className={collectionTileVariants({ size })} data-testid="collection-tile-image">
        <NextImage
          src={imageSrc}
          alt={collection.name}
          fill
          sizes="218px"
          className="object-cover"
          priority
          loading="eager"
        />
        <div
          className="absolute right-0 bottom-0 h-1/2 w-1/2 bg-size-[200%] bg-position-[100%_100%] bg-no-repeat blur-[5px]"
          style={{ backgroundImage: `url(${imageSrc})` }}
        />
        <div className={collectionTileOverlayVariants({ size })}>
          <Bookmark className="size-(--icon-size)" fill="currentColor" />
          <span className={collectionTileCountVariants({ size })}>{collection.itemCount}</span>
        </div>
      </div>
      {size === "large" && (
        <div className="text-foreground mb-1.5 text-sm font-bold" data-testid="collection-tile-name">
          {collection.name}
        </div>
      )}
    </Link>
  );
}

export { CollectionTile, type CollectionTileProps };
