"use client";

import { useUser } from "@/contexts/user-context";
import { UserAvatar } from "../../../molecules/user-avatar/user-avatar";
import { AuthButtons } from "./auth-buttons";

function HeaderUserSection() {
  const userContext = useUser();

  return (
    <div className="flex items-center justify-end gap-3">
      {userContext.logged ?
        <UserAvatar key="user-avatar" />
      : <AuthButtons key="auth-buttons" />}
    </div>
  );
}

export { HeaderUserSection };
