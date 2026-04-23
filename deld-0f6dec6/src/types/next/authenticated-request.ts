import type { NextRequest } from "next/server";
import type { User } from "@/models/users/user";

export type AuthenticatedRequest = NextRequest & {
  meta: {
    user: User;
  };
};
