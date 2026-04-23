import { setCookie } from "cookies-next/server";
import debugLib from "debug";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { businessAccountsTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { BusinessAccount } from "@/models/business-accounts/business-account";
import { BUSINESS_USER_COOKIE_MAX_AGE, BUSINESS_USER_COOKIE_NAME } from "./constants";

const debug = debugLib("services:business-accounts:login");

type LoginBusinessAccountInput = {
  accountEmail: string;
  password: string;
};

async function loginBusinessAccount(input: LoginBusinessAccountInput): Promise<BusinessAccount | null> {
  const { accountEmail, password } = input;
  debug(`Attempting login for business account: ${accountEmail}`);

  const businessAccount = await db
    .select()
    .from(businessAccountsTable)
    .where(eq(businessAccountsTable.accountEmail, accountEmail))
    .get();

  if (!businessAccount) {
    debug(`Business account not found: ${accountEmail}`);
    return null;
  }

  if (businessAccount.password !== password) {
    debug(`Invalid password for business account: ${accountEmail}`);
    return null;
  }

  await setCookie(BUSINESS_USER_COOKIE_NAME, businessAccount.id, {
    cookies,
    maxAge: BUSINESS_USER_COOKIE_MAX_AGE,
    path: "/",
    sameSite: "lax"
  });

  debug(`Login successful for business account: ${accountEmail}, businessAccountId=${businessAccount.id}`);
  return businessAccount;
}

export { loginBusinessAccount, type LoginBusinessAccountInput };
