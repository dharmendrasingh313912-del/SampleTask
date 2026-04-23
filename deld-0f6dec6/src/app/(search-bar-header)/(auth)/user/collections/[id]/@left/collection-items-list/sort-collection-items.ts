import type { CollectionItemWithRestaurant } from "@/models/collections/collection-item-with-restaurant";

type SortOption = "date-added" | "name" | "rating";

function sortCollectionItems(
  items: CollectionItemWithRestaurant[],
  sortBy: SortOption
): CollectionItemWithRestaurant[] {
  return items.slice().sort((a, b) => {
    switch (sortBy) {
      case "date-added":
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case "name":
        return a.restaurant.name.localeCompare(b.restaurant.name);
      case "rating":
        return b.restaurant.rating - a.restaurant.rating;
      default:
        return 0;
    }
  });
}

export { sortCollectionItems, type SortOption };
