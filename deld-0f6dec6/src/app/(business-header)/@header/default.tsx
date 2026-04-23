import { BusinessHeader } from "@/components/organisms/header/business-header";
import { checkBusinessSession } from "@/services/business-accounts/check-business-session";

export default async function BusinessHeaderSlot() {
  const businessAccount = await checkBusinessSession.cached();

  return <BusinessHeader businessAccount={businessAccount} />;
}
