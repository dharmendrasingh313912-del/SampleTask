import type { Entries } from "type-fest";
import type { CategorySlug } from "@/models/restaurants/category-slug";
import type { CuisineDisplayName } from "@/models/restaurants/cuisine-display-name";

const CATEGORIES_DICTIONARY = {
  afghan: "Afghan",
  american: "American",
  argentinian: "Argentinian",
  asian: "asian",
  bagel: "Bagel",
  bakery: "Bakery",
  bbq: "BBQ",
  bistro: "Bistro",
  brazilian: "Brazilian",
  breakfast: "Breakfast",
  british: "British",
  brunch: "Brunch",
  burger: "burger",
  cafe: "Cafe",
  cajun: "Cajun",
  cake: "Cake",
  california: "California",
  caribbean: "caribbean",
  chinese: "chinese",
  cocktail_bar: "Cocktail Bar",
  coffee_shop: "Coffee Shop",
  contemporary: "Contemporary",
  contemporary_american: "contemporary american",
  deli: "Deli",
  dessert: "Dessert",
  diner: "diner",
  farm_to_table: "Farm-to-Table",
  fast_food: "Fast Food",
  filipino: "Filipino",
  fine_dining: "fine_dining",
  french: "French",
  fusion: "fusion",
  gastropub: "Gastropub",
  german: "German",
  greek: "Greek",
  grill: "Grill",
  indian: "indian",
  italian: "Italian",
  japanese: "Japanese",
  lebanese: "Lebanese",
  mediterranean: "Mediterranean",
  mexican: "Mexican",
  middle_eastern: "Middle Eastern",
  moroccan: "Moroccan",
  nepalese: "Nepalese",
  organic: "Organic",
  pakistani: "pakistani",
  pancake: "Pancake",
  persian: "persian",
  peruvian: "Peruvian",
  pizza: "pizza",
  ramen: "Ramen",
  salvadoran: "Salvadoran",
  sandwich: "Sandwich",
  seafood: "seafood",
  south_african: "South African",
  southern: "Southern",
  southern_italian: "Southern Italian",
  spanish: "Spanish",
  sushi: "Sushi",
  tex_mex: "Tex-Mex",
  thai: "thai",
  tibetan: "Tibetan",
  turkish: "Turkish",
  udon: "Udon",
  vegetarian: "Vegetarian"
} as const satisfies Record<string, string>;

const CATEGORY_SLUGS = Object.keys(CATEGORIES_DICTIONARY) as (keyof typeof CATEGORIES_DICTIONARY)[];

function getCusineDisplayName(categorySlug: CategorySlug): CuisineDisplayName {
  const value: CuisineDisplayName | undefined = CATEGORIES_DICTIONARY[categorySlug];

  if (value === undefined) {
    throw new Error(`Category slug "${categorySlug}" is not found in the dictionary.`);
  }

  return value;
}

function getCategorySlug(cusineDisplayName: CuisineDisplayName): CategorySlug {
  const entries = Object.entries(CATEGORIES_DICTIONARY) as Entries<typeof CATEGORIES_DICTIONARY>;
  const entry = entries.find(([, displayName]) => displayName === cusineDisplayName);

  if (entry === undefined) {
    throw new Error(`Cusine display name "${cusineDisplayName}" is not found in the dictionary.`);
  }

  return entry[0];
}

export { CATEGORIES_DICTIONARY, CATEGORY_SLUGS, getCategorySlug, getCusineDisplayName };
