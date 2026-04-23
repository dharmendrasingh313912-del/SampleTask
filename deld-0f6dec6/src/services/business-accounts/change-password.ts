import debugLib from "debug";
import { eq } from "drizzle-orm";
import { businessAccountsTable } from "@/db/schema";
import { db } from "@/db/setup-db";

const debug = debugLib("services:business-accounts:change-password");

type ChangePasswordInput = {
  businessAccountId: string;
  currentPassword: string;
  newPassword: string;
};

async function changePassword(input: ChangePasswordInput): Promise<{ success: boolean; error?: string }> {
  const { businessAccountId, currentPassword, newPassword } = input;
  debug(`Attempting to change password for business account: ${businessAccountId}`);

  if (newPassword.length < 8) {
    debug(`New password is too short for business account: ${businessAccountId}`);
    return { success: false, error: "New password must be at least 8 characters" };
  }

  const businessAccount = await db
    .select()
    .from(businessAccountsTable)
    .where(eq(businessAccountsTable.id, businessAccountId))
    .get();

  if (!businessAccount) {
    debug(`Business account not found: ${businessAccountId}`);
    return { success: false, error: "Business account not found" };
  }

  if (businessAccount.password !== currentPassword) {
    debug(`Current password is incorrect for business account: ${businessAccountId}`);
    return { success: false, error: "Current password is incorrect" };
  }

  if (businessAccount.password === newPassword) {
    debug(`New password is the same as current password for business account: ${businessAccountId}`);
    return { success: false, error: "New password must be different from current password" };
  }

  const now = new Date().toISOString();

  await db
    .update(businessAccountsTable)
    .set({
      password: newPassword,
      updatedAt: now
    })
    .where(eq(businessAccountsTable.id, businessAccountId))
    .run();

  debug(`Password changed successfully for business account: ${businessAccountId}`);
  return { success: true };
}

export { changePassword, type ChangePasswordInput };
