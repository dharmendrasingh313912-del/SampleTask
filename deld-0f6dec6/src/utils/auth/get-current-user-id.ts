import { checkSession } from "@/services/auth/check-session";

async function getCurrentUserId(): Promise<string | null> {
  const user = await checkSession.cached();
  return user?.id ?? null;
}

export { getCurrentUserId };
