import { parseAsArrayOf, parseAsBoolean, parseAsString, parseAsStringLiteral } from "nuqs/server";
import { CATEGORY_SLUGS } from "../category-filter-option";
import { DISTANCE_FILTER_VALUES } from "../distance-filter-option";
import { FEATURE_FILTER_VALUES } from "../feature-filter-option";
import { PRICE_RANGE_VALUES } from "../price-range";
import { RESTAURANT_SORT_VALUES } from "../restaurant-sort-option";
import { SUGGESTED_FILTER_VALUES } from "../suggested-filter-option";

export const sharedParsers = {
  // `page` params must be implemented differently for server-side and client-side
  query: parseAsString,
  location: parseAsString,
  sort: parseAsStringLiteral(RESTAURANT_SORT_VALUES).withDefault("recommended"),
  price: parseAsStringLiteral(PRICE_RANGE_VALUES),
  suggested: parseAsArrayOf(parseAsStringLiteral(SUGGESTED_FILTER_VALUES)).withDefault([]),
  categories: parseAsArrayOf(parseAsStringLiteral(CATEGORY_SLUGS)).withDefault([]),
  features: parseAsArrayOf(parseAsStringLiteral(FEATURE_FILTER_VALUES)).withDefault([]),
  openNow: parseAsBoolean.withDefault(false),
  distance: parseAsStringLiteral(DISTANCE_FILTER_VALUES)
} as const;
