"use client";

import { useUser } from "@/contexts/user-context";
import { Avatar } from "../../atoms/avatar/avatar";
import { AvatarImage } from "../../atoms/avatar/avatar-image";
import { DropdownMenu } from "../../atoms/dropdown-menu/dropdown-menu";
import { DropdownMenuTrigger } from "../../atoms/dropdown-menu/dropdown-menu-trigger";
import { UserAvatarMenu } from "./user-avatar-menu";

function UserAvatar() {
  const userContext = useUser();

  if (!userContext.logged) {
    return null;
  }

  const { user } = userContext;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          id="user-avatar-menu-trigger"
          type="button"
          className="appearance-none border-0 bg-transparent p-0"
          data-testid="user-avatar-menu-trigger"
        >
          <Avatar className="size-9 cursor-pointer">
            <AvatarImage src={user.avatar} alt={`${user.firstName} ${user.lastName}`} data-testid="user-avatar-image" />
          </Avatar>
        </button>
      </DropdownMenuTrigger>
      <UserAvatarMenu user={user} />
    </DropdownMenu>
  );
}

export { UserAvatar };
