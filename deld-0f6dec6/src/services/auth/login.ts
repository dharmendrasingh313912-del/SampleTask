import { setCookie } from "cookies-next/server";
import debugLib from "debug";
import { count, eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { reviewsTable, usersTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import { InvalidCredentialsException } from "@/exceptions/invalid-credentials-exception";
import type { User } from "@/models/users/user";

const debug = debugLib("services:auth:login");

type LoginInput = { user: User } | { email: string; password: string };

async function login(input: LoginInput): Promise<User> {
  const logContext = "user" in input ? `userId=${input.user.id}` : `email=${input.email}`;
  debug(`Login started: ${logContext}`);

  let user: User;

  if ("user" in input) {
    user = input.user;
  } else {
    const { email, password } = input;

    const users = await db.select().from(usersTable).where(eq(usersTable.email, email)).limit(1).all();

    const foundUser = users[0];

    if (!foundUser || foundUser.password !== password) {
      debug(`Login failed: ${logContext}`);
      throw new InvalidCredentialsException({ credentials: { email, password } });
    }

    const userReviewCountResult = await db
      .select({ count: count() })
      .from(reviewsTable)
      .where(eq(reviewsTable.userId, foundUser.id))
      .get();

    const reviewCount = userReviewCountResult?.count ?? 0;

    user = {
      ...foundUser,
      reviewCount
    };
  }

  await setCookie("user", user.id, {
    cookies,
    maxAge: 60 * 60 * 24 * 30, // 30 days
    path: "/",
    sameSite: "lax"
  });

  debug(`Login succeeded: userId=${user.id}`);
  return user;
}

export { login, type LoginInput };
