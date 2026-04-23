import { getCookie } from "cookies-next/server";
import debugLib from "debug";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { cache } from "react";
import { businessAccountsTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { BusinessAccount } from "@/models/business-accounts/business-account";
import { BUSINESS_USER_COOKIE_NAME } from "./constants";

const debug = debugLib("services:business-accounts:check-session");

function parseCategories(categories: string | string[] | null, businessAccountId: string): string[] {
  if (Array.isArray(categories)) {
    return categories;
  }

  if (typeof categories !== "string") {
    return [];
  }

  try {
    const parsed = JSON.parse(categories);
    if (!Array.isArray(parsed)) {
      debug(`Categories is not an array for businessAccountId=${businessAccountId}`);
      return [];
    }
    return parsed.every((item) => typeof item === "string") ? parsed : [];
  } catch {
    debug(`Invalid categories JSON for businessAccountId=${businessAccountId}`);
    return [];
  }
}

async function checkBusinessSession(): Promise<BusinessAccount | null> {
  debug("Checking business session");
  const businessAccountId = await getCookie(BUSINESS_USER_COOKIE_NAME, { cookies });

  if (!businessAccountId) {
    debug("Business session not found");
    return null;
  }

  const businessAccount = await db
    .select()
    .from(businessAccountsTable)
    .where(eq(businessAccountsTable.id, businessAccountId))
    .get();

  if (!businessAccount) {
    debug(`Business session found but account not found: businessAccountId=${businessAccountId}`);
    return null;
  }

  debug(`Business session found: businessAccountId=${businessAccountId}`);

  return {
    ...businessAccount,
    categories: parseCategories(businessAccount.categories, businessAccountId)
  };
}

checkBusinessSession.cached = cache(checkBusinessSession);

export { checkBusinessSession };
