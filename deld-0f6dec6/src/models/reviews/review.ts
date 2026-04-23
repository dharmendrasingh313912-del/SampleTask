import type { User } from "@/models/users/user";

export type DishTag = {
  dishName: string;
  rating: number;
  tags: string[];
};

export type ReviewUser = Pick<
  User,
  "id" | "username" | "email" | "firstName" | "lastName" | "avatar" | "location" | "reviewCount"
>;

export type Review = {
  id: string;
  restaurantId: string;
  user: ReviewUser;
  rating: number;
  title: string;
  text: string;
  date: string;
  helpful: number;
  photos: string[];
  tags: string[];
  dishTags: DishTag[];
  visitType: "dine-in" | "takeout" | "delivery";
  partySize: number;
  occasion: string | null;
  createdAt: string;
  updatedAt: string;
};
