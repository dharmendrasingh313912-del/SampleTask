"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import type { Collection } from "@/models/collections/collection";
import { Button } from "../../../atoms/button/button";
import { CollectionTile } from "../../../molecules/collection-tile/collection-tile";
import { useAddCollectionItem } from "../use-add-collection-item";
import { useRemoveCollectionItem } from "../use-remove-collection-item";

type CollectionItemProps = {
  collection: Collection;
  restaurantId: string;
};

function CollectionItem({ collection, restaurantId }: CollectionItemProps) {
  const lastNameInitial = collection.user.lastName.charAt(0).toUpperCase();
  const isSaved = collection.items.some((item) => item.restaurantId === restaurantId);

  const { mutateAsync: addItem, isPending: isAdding } = useAddCollectionItem(collection, restaurantId);
  const { mutateAsync: removeItem, isPending: isRemoving } = useRemoveCollectionItem(collection, restaurantId);

  const handleSave = async () => {
    return addItem({
      collectionId: collection.id,
      restaurantIds: [restaurantId]
    });
  };

  const handleRemove = async () => {
    return removeItem({
      collectionId: collection.id,
      restaurantIds: [restaurantId]
    });
  };

  return (
    <div className="flex flex-row items-center justify-between gap-6 py-4">
      <div className="flex flex-row gap-4">
        <CollectionTile collection={collection} size="mini" />
        <div className="flex flex-col justify-between">
          <div className="flex flex-col">
            <Link
              href={`/user/collections/${collection.id}`}
              className="text-link text-sm leading-5 font-extrabold hover:underline"
              data-testid="collection-item-name"
            >
              {collection.name}
            </Link>
            <div className="text-xs leading-4 font-medium text-gray-800" data-testid="collection-item-author">
              By {collection.user.firstName} {lastNameInitial}.
            </div>
          </div>
          <div className="text-sm leading-5 font-medium text-gray-800" data-testid="collection-item-restaurants-count">
            {collection.itemCount} Places
          </div>
        </div>
      </div>
      {isSaved ?
        <div className="flex flex-row items-center gap-12 text-gray-800" data-testid="collection-item-saved">
          <div className="flex flex-row items-center gap-2">
            <Check className="size-4" />
            <span className="text-sm leading-5 font-medium">Saved</span>
          </div>
          <Button variant="link" className="hover:underline" onClick={handleRemove} loading={isRemoving}>
            Remove
          </Button>
        </div>
      : <Button variant="primary" size="xl" onClick={handleSave} loading={isAdding}>
          Save
        </Button>
      }
    </div>
  );
}

export { CollectionItem, type CollectionItemProps };
