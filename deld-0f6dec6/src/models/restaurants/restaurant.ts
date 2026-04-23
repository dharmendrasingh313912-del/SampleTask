import type { PriceRange } from "./price-range";

export type RestaurantLocation = {
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  neighborhood: string;
  district: string;
  landmarks: string[];
};

export type MenuItem = {
  id: string;
  category: string;
  name: string;
  description: string;
  price: number;
  ingredients: string[];
  dietary: string[];
  spiceLevel: number;
  calories: number;
};

// Photo type definitions
export type MenuPhoto = {
  url: string;
  type: string;
  menu_type: string;
};

export type FoodPhoto = {
  url: string;
  type: string;
  category: string;
};

export type Photo = string | MenuPhoto | FoodPhoto;

export type RestaurantPhotos = {
  general: string[];
  menu: MenuPhoto[];
  food: FoodPhoto[];
};

export type RestaurantContact = {
  phone?: string;
  website?: string;
  email?: string | null;
};

export type Restaurant = {
  id: string;
  name: string;
  cuisine: string[];
  location: RestaurantLocation;
  rating: number;
  reviewCount: number;
  priceRange: PriceRange;
  features: Record<string, boolean>;
  dietaryOptions: string[] | null;
  hours: Record<
    string,
    {
      open: string;
      close: string;
    }
  >;
  menu: MenuItem[] | null;
  photos: RestaurantPhotos | null;
  contact: RestaurantContact | null;
  createdAt: string | null;
  updatedAt: string | null;
};
