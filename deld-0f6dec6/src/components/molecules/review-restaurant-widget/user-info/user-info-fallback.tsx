import type { ComponentPropsWithoutRef } from "react";
import { UserInfo } from "./user-info";

type UserInfoFallbackProps = ComponentPropsWithoutRef<"div">;

function UserInfoFallback({ ...props }: UserInfoFallbackProps) {
  return <UserInfo userName="Username" location="Location" reviewsCount={0} photosCount={0} {...props} />;
}

export { UserInfoFallback, type UserInfoFallbackProps };
