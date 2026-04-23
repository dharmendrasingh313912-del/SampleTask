import { deleteCookie, getCookie } from "cookies-next/server";
import debugLib from "debug";
import { cookies } from "next/headers";
import { BUSINESS_USER_COOKIE_NAME } from "./constants";

const debug = debugLib("services:business-accounts:logout");

async function logoutBusinessAccount(): Promise<boolean> {
  const businessUserCookie = await getCookie(BUSINESS_USER_COOKIE_NAME, { cookies });
  debug(`Business logout started: businessAccountId=${businessUserCookie ?? "none"}`);
  await deleteCookie(BUSINESS_USER_COOKIE_NAME, { cookies });
  const wasLoggedIn = businessUserCookie !== undefined;
  debug(`Business logout completed: wasLoggedIn=${wasLoggedIn}`);
  return wasLoggedIn;
}

export { logoutBusinessAccount };
