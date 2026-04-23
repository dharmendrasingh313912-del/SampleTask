import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { InvalidCredentialsException } from "@/exceptions/invalid-credentials-exception";
import type { User } from "@/models/users/user";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { BadRequestException } from "@/server/exceptions/bad-request-exception";
import { UnauthorizedException } from "@/server/exceptions/unauthorized-exception";
import { login } from "@/services/auth/login";

const loginSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(1, "Password is required")
});

type LoginBody = z.infer<typeof loginSchema>;

type LoginResponse = {
  success: true;
  data: {
    user: User;
  };
};

export const POST = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (request: NextRequest): Promise<NextResponse<LoginResponse>> => {
    const body = await request.json();

    const validationResult = loginSchema.safeParse(body);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: "Invalid request body",
        details: validationResult.error.issues
      });
    }

    const validatedData: LoginBody = validationResult.data;

    let user: User;

    try {
      user = await login(validatedData);
    } catch (error) {
      if (error instanceof InvalidCredentialsException) {
        throw new UnauthorizedException({ message: "Invalid email or password" });
      }
      throw error;
    }

    const response: LoginResponse = {
      success: true,
      data: {
        user
      }
    };

    return NextResponse.json(response);
  })
  .build();
