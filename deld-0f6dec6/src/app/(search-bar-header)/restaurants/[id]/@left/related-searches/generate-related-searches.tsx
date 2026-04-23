import { getCategorySlug } from "@/features/restaurants/category-filter-option";
import type { CategorySlug } from "@/models/restaurants/category-slug";
import type { CuisineDisplayName } from "@/models/restaurants/cuisine-display-name";

export type CusineSearchTerm = { type: "cusine"; value: CategorySlug; label: string };

export type CommonSearchTerm = { type: "common"; value: string; label: string };

export type RelatedSearchTerm = CusineSearchTerm | CommonSearchTerm;

export type RelatedSearches = RelatedSearchTerm[];

const commonSearches: CommonSearchTerm[] = [
  "Hot and New Restaurants",
  "Lunch",
  "Dinner",
  "Sandwiches",
  "Breakfast"
].map((label: string) => ({ type: "common", value: label, label }));

export function generateRelatedSearches(cuisines: string[]): RelatedSearchTerm[] {
  const cuisineSearches = cuisines.map(
    (cuisine: string): CusineSearchTerm => ({
      type: "cusine",
      value: getCategorySlug(cuisine as CuisineDisplayName),
      label: `${cuisine} Food`
    })
  );

  return [...cuisineSearches, ...commonSearches].slice(0, 6);
}
