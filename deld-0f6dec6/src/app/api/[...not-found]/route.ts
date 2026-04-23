import { NextRequest } from "next/server";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { NotFoundException } from "@/server/exceptions/not-found-exception";

export const handler = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (_request: NextRequest) => {
    throw new NotFoundException({
      message: "The requested resource was not found"
    });
  })
  .build();

export const HEAD = handler;
export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
export const OPTIONS = handler;
