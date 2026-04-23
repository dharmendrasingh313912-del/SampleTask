import debugLib from "debug";
import { usersTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import { DEFAULT_COLLECTION_NAME } from "@/features/collections/constants";
import type { User } from "@/models/users/user";
import { createCollection } from "@/services/collections/collections/create-collection";

const debug = debugLib("services:users:create");

type CreateUserInput = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

const avatars = [
  "/images/avatars/sarah_chen.svg",
  "/images/avatars/mike_rodriguez.svg",
  "/images/avatars/elena_papadopoulos.svg",
  "/images/avatars/james_wilson.svg",
  "/images/avatars/david_thompson.svg"
] as const;

async function createUser(input: CreateUserInput): Promise<User> {
  const { firstName, lastName, email, password } = input;
  debug(`Creating user: email=${email}, firstName=${firstName}, lastName=${lastName}`);

  const userId = `user_${Date.now()}`;
  const username = `${firstName.toLowerCase()}_${lastName.toLowerCase()}_${userId.slice(-4)}`;
  const now = new Date().toISOString();

  const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)]!;

  const newUser: Omit<User, "reviewCount"> = {
    id: userId,
    username,
    email,
    password,
    firstName,
    lastName,
    avatar: randomAvatar,
    location: {
      city: "San Francisco",
      state: "CA"
    },
    preferences: {
      cuisines: ["American", "Italian"],
      dietaryRestrictions: [],
      priceRange: ["$$", "$$$"] as Array<"$" | "$$" | "$$$" | "$$$$">
    },
    averageRating: 4.0,
    createdAt: now,
    updatedAt: now
  };

  await db.insert(usersTable).values(newUser).run();

  debug(`User created: userId=${userId}, username=${username}`);

  await createCollection({ userId, name: DEFAULT_COLLECTION_NAME });
  debug(`Default collection created for user: userId=${userId}`);

  return {
    ...newUser,
    reviewCount: 0
  };
}

export { createUser, type CreateUserInput };
