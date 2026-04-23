import { getCookie } from "cookies-next/server";
import debugLib from "debug";
import { count, eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { cache } from "react";
import { reviewsTable, usersTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { User } from "@/models/users/user";

const debug = debugLib("services:auth:check-session");

async function checkSession(): Promise<User | null> {
  debug("Checking session");
  const userId = await getCookie("user", { cookies });

  if (!userId) {
    debug("Session not found");
    return null;
  }

  const users = await db.select().from(usersTable).where(eq(usersTable.id, userId)).limit(1).all();

  const user = users[0];

  if (!user) {
    debug(`Session found but user not found: userId=${userId}`);
    return null;
  }

  const userReviewCountResult = await db
    .select({ count: count() })
    .from(reviewsTable)
    .where(eq(reviewsTable.userId, userId))
    .get();

  const reviewCount = userReviewCountResult?.count ?? 0;

  debug(`Session found: userId=${userId}`);
  return {
    ...user,
    reviewCount
  };
}

checkSession.cached = cache(checkSession);

export { checkSession };
