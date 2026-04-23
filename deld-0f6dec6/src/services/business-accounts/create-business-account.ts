import { setCookie } from "cookies-next/server";
import debugLib from "debug";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { v4 as uuidv4 } from "uuid";
import { businessAccountsTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { BusinessAccount, BusinessAccountAddress } from "@/models/business-accounts/business-account";
import { BUSINESS_USER_COOKIE_MAX_AGE, BUSINESS_USER_COOKIE_NAME } from "./constants";

const debug = debugLib("services:business-accounts:create");

type CreateBusinessAccountInput = {
  businessName: string;
  businessEmail: string;
  categories: string[];
  address?: BusinessAccountAddress;
  firstName: string;
  lastName: string;
  accountEmail: string;
  password: string;
};

async function createBusinessAccount(input: CreateBusinessAccountInput): Promise<string | null> {
  const { businessName, businessEmail, categories, address, firstName, lastName, accountEmail, password } = input;
  debug(`Creating business account: ${JSON.stringify({ businessName, businessEmail, accountEmail })}`);

  const existingBusinessAccount = await db
    .select()
    .from(businessAccountsTable)
    .where(eq(businessAccountsTable.accountEmail, accountEmail))
    .get();

  if (existingBusinessAccount) {
    debug(`Business account already exists with account email: ${accountEmail}`);
    return null;
  }

  const businessAccountId = uuidv4();
  const now = new Date().toISOString();

  const newBusinessAccount: Omit<BusinessAccount, "id" | "createdAt" | "updatedAt"> & {
    id: string;
    createdAt: string;
    updatedAt: string;
  } = {
    id: businessAccountId,
    businessName,
    businessEmail,
    categories,
    address: address ?? null,
    firstName,
    lastName,
    accountEmail,
    password,
    phone: null,
    website: null,
    menuLink: null,
    createdAt: now,
    updatedAt: now
  };

  await db.insert(businessAccountsTable).values(newBusinessAccount).run();
  debug(`Business account created: ${JSON.stringify({ businessAccountId })}`);

  // Automatically log in the user after account creation
  await setCookie(BUSINESS_USER_COOKIE_NAME, businessAccountId, {
    cookies,
    maxAge: BUSINESS_USER_COOKIE_MAX_AGE,
    path: "/",
    sameSite: "lax"
  });

  return businessAccountId;
}

export { createBusinessAccount, type CreateBusinessAccountInput };
