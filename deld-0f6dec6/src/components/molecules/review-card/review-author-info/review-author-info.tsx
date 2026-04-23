import { CircleDot } from "lucide-react";
import type { ComponentProps } from "react";
import { Avatar } from "@/components/atoms/avatar/avatar";
import { AvatarFallback } from "@/components/atoms/avatar/avatar-fallback";
import { AvatarImage } from "@/components/atoms/avatar/avatar-image";
import type { ReviewUser } from "@/models/reviews/review";
import { cn } from "@/utils/shadcn/cn";

type ReviewAuthorInfoProps = ComponentProps<"div"> & {
  name: string;
  avatarUrl?: string;
  location: ReviewUser["location"];
  reviewCount: number;
};

function ReviewAuthorInfo(props: ReviewAuthorInfoProps) {
  const { name, avatarUrl, location, reviewCount, className, ...rest } = props;

  return (
    <div className={cn("flex flex-row gap-3", className)} {...rest}>
      <Avatar className="size-16">
        {avatarUrl && <AvatarImage src={avatarUrl} alt={name} />}
        <AvatarFallback>{name.charAt(0).toUpperCase()}</AvatarFallback>
      </Avatar>
      <div className="flex flex-col gap-1">
        <div className="flex flex-col">
          <span className="text-base font-extrabold">{name}</span>
          <span className="text-sm font-medium">{`${location.city}, ${location.state}`}</span>
        </div>
        <div className="text-secondary-foreground flex flex-row items-center gap-1 text-sm font-bold">
          <CircleDot className="size-4 text-inherit" />
          <span className="text-inherit">{reviewCount} reviews</span>
        </div>
      </div>
    </div>
  );
}

export { ReviewAuthorInfo, type ReviewAuthorInfoProps };
