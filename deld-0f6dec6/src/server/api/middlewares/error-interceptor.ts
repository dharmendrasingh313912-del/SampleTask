import { type NextRequest, NextResponse } from "next/server";
import type { RouteContext } from "@/types/next/route-context";
import { HttpException } from "../../exceptions/http-exception";
import { InternalServerException } from "../../exceptions/internal-server-exception";
import type { NextCallback } from "../composable-api-middleware-interface";

export async function errorInterceptor(req: NextRequest, _ctx: RouteContext, next: NextCallback): Promise<Response> {
  try {
    return await next(req);
  } catch (e: unknown) {
    let httpEx: HttpException;

    if (e instanceof HttpException) {
      httpEx = e;
    } else {
      httpEx = new InternalServerException({ cause: e });
    }

    // Log only server errors
    if (httpEx.status >= 500) {
      console.error(e);
    }

    const body: object = httpEx.serialize();

    return NextResponse.json(body, {
      status: httpEx.status,
      headers: { "Cache-Control": "no-store" }
    });
  }
}
