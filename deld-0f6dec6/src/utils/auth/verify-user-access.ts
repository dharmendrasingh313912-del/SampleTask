import { getCurrentUserId } from "./get-current-user-id";

async function verifyUserAccess(requestedUserId: string | undefined): Promise<string | null> {
  const currentUserId = await getCurrentUserId();

  if (!currentUserId) {
    return null;
  }

  if (!requestedUserId) {
    return currentUserId;
  }

  if (requestedUserId !== currentUserId) {
    return null;
  }

  return currentUserId;
}

export { verifyUserAccess };
