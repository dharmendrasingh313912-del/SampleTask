import type { NextRequest } from "next/server";
import type { BusinessAccount } from "@/models/business-accounts/business-account";
import { checkBusinessSession } from "@/services/business-accounts/check-business-session";
import type { RouteContext } from "@/types/next/route-context";
import { UnauthorizedException } from "../../exceptions/unauthorized-exception";
import type { NextCallback } from "../composable-api-middleware-interface";

type BusinessAuthenticatedRequest = NextRequest & {
  meta: {
    businessAccount: BusinessAccount;
  };
};

export async function businessAuthMiddleware(
  req: NextRequest,
  _ctx: RouteContext,
  next: NextCallback<BusinessAuthenticatedRequest>
): Promise<Response> {
  const businessAccount = await checkBusinessSession();

  if (!businessAccount) {
    throw new UnauthorizedException({
      message: "Business authentication required"
    });
  }

  const authenticatedReq = req as BusinessAuthenticatedRequest;
  authenticatedReq.meta = { businessAccount };

  return next(authenticatedReq);
}

export type { BusinessAuthenticatedRequest };
