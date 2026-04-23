import type { User } from "../users/user";
import type { CollectionItem } from "./collection-item";

export type Collection = {
  id: string;
  userId: string;
  name: string;
  itemCount: number;
  firstItemImageUrl: string | null;
  createdAt: string;
  updatedAt: string;
  items: CollectionItem[];
  user: Pick<User, "firstName" | "lastName">;
};
