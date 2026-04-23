"use client";

import { useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { LogOut, Settings } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { DropdownMenuContent } from "@/components/atoms/dropdown-menu/dropdown-menu-content";
import { DropdownMenuItem } from "@/components/atoms/dropdown-menu/dropdown-menu-item";

function BusinessUserAvatarMenu() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  function handleAccountSettings() {
    router.push("/biz/account-settings");
  }

  async function handleLogout() {
    try {
      setIsLoggingOut(true);
      await axios.post("/api/business-accounts/logout");

      queryClient.clear();

      router.push("/biz/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <DropdownMenuContent align="end" data-testid="business-user-avatar-menu">
      <DropdownMenuItem onClick={handleAccountSettings} data-testid="business-user-avatar-menu-account-settings">
        <Settings className="size-3.5" />
        Account Settings
      </DropdownMenuItem>
      <DropdownMenuItem onClick={handleLogout} disabled={isLoggingOut} data-testid="business-user-avatar-menu-logout">
        <LogOut className="size-3.5" />
        {isLoggingOut ? "Logging out..." : "Log out"}
      </DropdownMenuItem>
    </DropdownMenuContent>
  );
}

export { BusinessUserAvatarMenu };
