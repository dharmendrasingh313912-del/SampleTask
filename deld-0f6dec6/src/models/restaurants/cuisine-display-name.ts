import { CATEGORIES_DICTIONARY } from "@/features/restaurants/category-filter-option";
import type { CategorySlug } from "./category-slug";

export type CuisineDisplayName = (typeof CATEGORIES_DICTIONARY)[CategorySlug];
