import { deleteCookie, getCookie } from "cookies-next/server";
import debugLib from "debug";
import { cookies } from "next/headers";

const debug = debugLib("services:auth:logout");

async function logout(): Promise<boolean> {
  const userCookie = await getCookie("user", { cookies });
  debug(`Logout started: userId=${userCookie ?? "none"}`);
  await deleteCookie("user", { cookies });
  const wasLoggedIn = userCookie !== undefined;
  debug(`Logout completed: wasLoggedIn=${wasLoggedIn}`);
  return wasLoggedIn;
}

export { logout };
