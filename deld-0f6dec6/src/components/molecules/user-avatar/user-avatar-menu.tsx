import { Bookmark, LogOutIcon, MessageSquare } from "lucide-react";
import NextLink from "next/link";
import type { User } from "@/models/users/user";
import { DropdownMenuContent } from "../../atoms/dropdown-menu/dropdown-menu-content";
import { DropdownMenuItem } from "../../atoms/dropdown-menu/dropdown-menu-item";
import { DropdownMenuLabel } from "../../atoms/dropdown-menu/dropdown-menu-label";
import { DropdownMenuSeparator } from "../../atoms/dropdown-menu/dropdown-menu-separator";
import { useLogoutMutation } from "./use-logout-mutation";

type UserAvatarMenuProps = {
  user: User;
};

function UserAvatarMenu(props: UserAvatarMenuProps) {
  const { user } = props;
  const logoutMutation = useLogoutMutation();

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <DropdownMenuContent align="end" className="w-[225px]" data-testid="user-avatar-menu">
      <DropdownMenuLabel>
        {user.firstName} {user.lastName}
      </DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuItem asChild data-testid="user-avatar-menu-collections">
        <NextLink href="/user/collections" className="no-underline">
          <Bookmark className="size-6" />
          My Collections
        </NextLink>
      </DropdownMenuItem>
      <DropdownMenuItem asChild data-testid="user-avatar-menu-reviews">
        <NextLink href="/user/reviews" className="no-underline">
          <MessageSquare className="size-6" />
          My Reviews
        </NextLink>
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem
        className="w-full font-bold"
        onClick={handleLogout}
        loading={logoutMutation.isPending}
        data-testid="user-avatar-menu-logout"
      >
        <LogOutIcon className="size-6" />
        Log out
      </DropdownMenuItem>
    </DropdownMenuContent>
  );
}

export { UserAvatarMenu };
