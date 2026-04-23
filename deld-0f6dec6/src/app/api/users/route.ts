import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import type { User } from "@/models/users/user";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { BadRequestException } from "@/server/exceptions/bad-request-exception";
import { login } from "@/services/auth/login";
import { createUser } from "@/services/users/create-user";
import { nameValidation } from "@/utils/validation/name-validation";

const createUserSchema = z.object({
  firstName: nameValidation,
  lastName: nameValidation,
  email: z.email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters")
});

type CreateUserBody = z.infer<typeof createUserSchema>;

type CreateUserResponse = {
  success: true;
  data: { user: User };
};

export const POST = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (request: NextRequest): Promise<NextResponse<CreateUserResponse>> => {
    const body = await request.json();

    const validationResult = createUserSchema.safeParse(body);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: "Invalid request body",
        details: validationResult.error.issues
      });
    }

    const validatedData: CreateUserBody = validationResult.data;

    const user = await createUser(validatedData);

    await login({ user });

    const response: CreateUserResponse = {
      success: true,
      data: { user }
    };

    return NextResponse.json(response, { status: 201 });
  })
  .build();
