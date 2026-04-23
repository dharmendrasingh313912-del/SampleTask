export type UserLocation = {
  city: string;
  state: string;
};

export type UserPreferences = {
  cuisines: string[];
  dietaryRestrictions: string[];
  priceRange: Array<"$" | "$$" | "$$$" | "$$$$">;
};

export type User = {
  id: string;
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  avatar: string;
  location: UserLocation;
  preferences: UserPreferences;
  reviewCount: number;
  averageRating: number;
  createdAt: string;
  updatedAt: string;
};
