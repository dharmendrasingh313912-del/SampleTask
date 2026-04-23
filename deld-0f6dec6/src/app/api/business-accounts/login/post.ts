import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import type { BusinessAccount } from "@/models/business-accounts/business-account";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { BadRequestException } from "@/server/exceptions/bad-request-exception";
import { UnauthorizedException } from "@/server/exceptions/unauthorized-exception";
import { loginBusinessAccount } from "@/services/business-accounts/login-business-account";

const loginBusinessAccountSchema = z.object({
  accountEmail: z.email("Invalid email address"),
  password: z.string().min(1, "Password is required")
});

type LoginBusinessAccountBody = z.infer<typeof loginBusinessAccountSchema>;

type LoginBusinessAccountResponse = {
  success: true;
  data: {
    businessAccount: BusinessAccount;
  };
};

export const POST = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (request: NextRequest): Promise<NextResponse<LoginBusinessAccountResponse>> => {
    const body = await request.json();

    const validationResult = loginBusinessAccountSchema.safeParse(body);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: "Invalid request body",
        details: validationResult.error.issues
      });
    }

    const validatedData: LoginBusinessAccountBody = validationResult.data;

    const businessAccount = await loginBusinessAccount({
      accountEmail: validatedData.accountEmail,
      password: validatedData.password
    });

    if (!businessAccount) {
      throw new UnauthorizedException({
        message: "Invalid email or password"
      });
    }

    const response: LoginBusinessAccountResponse = {
      success: true,
      data: {
        businessAccount
      }
    };

    return NextResponse.json(response, { status: 200 });
  })
  .build();
