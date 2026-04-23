"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import type { BusinessAccount } from "@/models/business-accounts/business-account";

type DashboardSidebarProps = {
  businessAccount: Pick<BusinessAccount, "businessName" | "address">;
};

function DashboardSidebar({ businessAccount }: DashboardSidebarProps) {
  const pathname = usePathname();

  const navItems = [
    { href: "/biz/dashboard", label: "Business Information" },
    { href: "/biz/dashboard/reviews", label: "Reviews" }
  ];

  return (
    <div className="w-1/5">
      <h2 className="text-2xl font-semibold" data-testid="business-name-sidebar">
        {businessAccount.businessName}
      </h2>
      {businessAccount.address && (
        <div className="mt-2 text-gray-600" data-testid="business-location">
          <p>
            {businessAccount.address.city}, {businessAccount.address.state} {businessAccount.address.zipCode}
          </p>
          <p>{businessAccount.address.country}</p>
        </div>
      )}

      <nav className="mt-6" data-testid="dashboard-navigation">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <NextLink
                  href={item.href}
                  data-testid={`nav-link-${item.href.split("/").pop() || "home"}`}
                  className={`block rounded-lg px-4 py-2 transition-colors ${
                    isActive ? "bg-primary text-white" : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {item.label}
                </NextLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

export { DashboardSidebar };
