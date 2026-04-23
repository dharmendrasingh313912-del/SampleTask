import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { ClaimBusinessProvider } from "@/contexts/claim-business-context";
import { checkSession } from "@/services/auth/check-session";
import { checkBusinessSession } from "@/services/business-accounts/check-business-session";

type ClaimBusinessLayoutProps = {
  step: ReactNode;
};

async function ClaimBusinessLayout(props: ClaimBusinessLayoutProps) {
  const { step } = props;

  const [user, businessAccount] = await Promise.all([checkSession(), checkBusinessSession()]);

  if (user) {
    redirect("/");
  }

  if (businessAccount) {
    redirect("/biz/dashboard");
  }

  return (
    <ClaimBusinessProvider>
      <div className="grid min-h-[calc(100vh-80px)] grid-cols-2">
        <div className="flex items-start justify-center px-8 pt-12">
          <div className="w-full max-w-md">{step}</div>
        </div>

        <div className="bg-gray-50" />
      </div>
    </ClaimBusinessProvider>
  );
}

export default ClaimBusinessLayout;
