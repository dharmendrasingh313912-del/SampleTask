import { Image as ImageIcon, SquareAsterisk as SquareAsteriskIcon } from "lucide-react";
import type { ComponentPropsWithoutRef } from "react";
import avatarFallbackImage from "@/assets/avatar-fallback.png";
import { Avatar } from "@/components/atoms/avatar/avatar";
import { AvatarImage } from "@/components/atoms/avatar/avatar-image";
import { cn } from "@/utils/shadcn/cn";

type UserInfoProps = ComponentPropsWithoutRef<"div"> & {
  avatarImg?: string;
  userName: string;
  location: string;
  reviewsCount: number;
  photosCount: number;
};

function UserInfo({
  className,
  avatarImg = avatarFallbackImage.src,
  userName,
  location,
  reviewsCount,
  photosCount,
  ...props
}: UserInfoProps) {
  return (
    <div className={cn("flex flex-1 flex-row gap-3", className)} {...props}>
      <Avatar className="size-16">
        <AvatarImage src={avatarImg} alt={userName} />
      </Avatar>

      <div className="flex flex-col">
        <div className="text-base font-bold">{userName}</div>
        <div className="text-sm font-normal">{location}</div>

        <div className="text-secondary-foreground mt-1 flex flex-row gap-2">
          <div className="flex flex-row items-center gap-1">
            <SquareAsteriskIcon className="size-4" />
            <span className="text-sm font-semibold">{reviewsCount}</span>
          </div>
          <div className="flex flex-row items-center gap-1">
            <ImageIcon className="size-4" />
            <span className="text-sm font-semibold">{photosCount}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export { UserInfo, type UserInfoProps };
