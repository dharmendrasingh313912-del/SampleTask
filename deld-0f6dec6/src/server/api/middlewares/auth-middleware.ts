import type { NextRequest } from "next/server";
import { checkSession } from "@/services/auth/check-session";
import type { AuthenticatedRequest } from "@/types/next/authenticated-request";
import type { RouteContext } from "@/types/next/route-context";
import { UnauthorizedException } from "../../exceptions/unauthorized-exception";
import type { NextCallback } from "../composable-api-middleware-interface";

export async function authMiddleware(
  req: NextRequest,
  _ctx: RouteContext,
  next: NextCallback<AuthenticatedRequest>
): Promise<Response> {
  const user = await checkSession();

  if (!user) {
    throw new UnauthorizedException({
      message: "Authentication required"
    });
  }

  const authenticatedReq = req as AuthenticatedRequest;
  authenticatedReq.meta = { user };

  return next(authenticatedReq);
}
