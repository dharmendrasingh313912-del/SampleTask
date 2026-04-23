import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { checkBusinessSession } from "@/services/business-accounts/check-business-session";
import { DashboardSidebar } from "./dashboard-sidebar";

type DashboardLayoutProps = {
  children: ReactNode;
};

async function DashboardLayout({ children }: DashboardLayoutProps) {
  const businessAccount = await checkBusinessSession();

  if (!businessAccount) {
    redirect("/biz/login");
  }

  return (
    <div className="container mx-auto px-4 py-8" data-testid="business-dashboard">
      <div className="flex gap-6">
        <DashboardSidebar businessAccount={businessAccount} />
        <div className="w-4/5">{children}</div>
      </div>
    </div>
  );
}

export default DashboardLayout;
