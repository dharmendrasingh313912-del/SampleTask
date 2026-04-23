import type { Restaurant } from "../restaurants/restaurant";
import type { CollectionItem } from "./collection-item";

export type CollectionItemWithRestaurant = CollectionItem & {
  restaurant: Restaurant;
};
