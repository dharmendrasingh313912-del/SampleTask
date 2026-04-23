"use client";

import NextImage from "next/image";
import ProfileSvg from "@/assets/profile.svg";
import { Avatar } from "@/components/atoms/avatar/avatar";
import { AvatarFallback } from "@/components/atoms/avatar/avatar-fallback";
import { DropdownMenu } from "@/components/atoms/dropdown-menu/dropdown-menu";
import { DropdownMenuTrigger } from "@/components/atoms/dropdown-menu/dropdown-menu-trigger";
import type { BusinessAccount } from "@/models/business-accounts/business-account";
import { BusinessUserAvatarMenu } from "./business-user-avatar-menu";

type BusinessUserAvatarProps = {
  businessAccount: BusinessAccount;
};

function BusinessUserAvatar(_props: BusinessUserAvatarProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" className="cursor-pointer outline-hidden" data-testid="business-user-avatar-menu-trigger">
          <Avatar className="size-9">
            <AvatarFallback>
              <NextImage src={ProfileSvg} alt="Profile" width={36} height={36} />
            </AvatarFallback>
          </Avatar>
        </button>
      </DropdownMenuTrigger>
      <BusinessUserAvatarMenu />
    </DropdownMenu>
  );
}

export { BusinessUserAvatar };
