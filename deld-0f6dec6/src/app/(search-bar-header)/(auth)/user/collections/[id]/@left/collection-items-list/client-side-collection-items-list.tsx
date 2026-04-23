"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Divider } from "@/components/atoms/divider/divider";
import { collectionRestaurantsQueryOptions } from "@/queries/collections/collection-restaurants/client-side";
import { CollectionSortDropdown } from "./collection-sort-dropdown";
import { RestaurantInfo } from "./restaurant-info/restaurant-info";
import { sortCollectionItems, type SortOption } from "./sort-collection-items";

type ClientSideCollectionItemsListProps = {
  collectionId: string;
};

function ClientSideCollectionItemsList({ collectionId }: ClientSideCollectionItemsListProps) {
  const { data: items } = useSuspenseQuery(collectionRestaurantsQueryOptions({ collectionId }));
  const [sortBy, setSortBy] = useState<SortOption>("date-added");
  const itemsCount = items.length;

  const sortedItems = sortCollectionItems(items, sortBy);

  return (
    <div className="mb-18 flex flex-col px-9" data-testid="collection-items-list">
      <h2 className="mb-[6px] text-base leading-[21px] font-bold" data-testid="collection-items-count">
        {itemsCount} {itemsCount === 1 ? "Place" : "Places"}
      </h2>

      <CollectionSortDropdown sortBy={sortBy} onSortChange={setSortBy} />

      <Divider className="mb-3" />

      <ul className="m-0 list-none p-0" data-testid="collection-items">
        {sortedItems.map((item, index) => (
          <li key={item.id}>
            <RestaurantInfo restaurantId={item.restaurantId} className="py-[18px]" />
            {index < sortedItems.length - 1 && <Divider />}
          </li>
        ))}
      </ul>
    </div>
  );
}

export { ClientSideCollectionItemsList, type ClientSideCollectionItemsListProps };
