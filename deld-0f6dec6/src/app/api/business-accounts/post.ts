import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  CANADIAN_PROVINCES,
  US_STATES
} from "@/components/organisms/claim-business-steps/address-step/address-constants";
import type { BusinessAccount } from "@/models/business-accounts/business-account";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { BadRequestException } from "@/server/exceptions/bad-request-exception";
import { UnprocessableContentException } from "@/server/exceptions/unprocessable-content-exception";
import { createBusinessAccount } from "@/services/business-accounts/create-business-account";
import { nameValidation } from "@/utils/validation/name-validation";

const canadianPostalCodeRegex = /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTVXY][ -]?\d[ABCEGHJ-NPRSTVXY]\d$/i;
const usZipCodeRegex = /^\d{5}(-\d{4})?$/;

const CANADIAN_PROVINCES_SET = new Set(CANADIAN_PROVINCES);
const US_STATES_SET = new Set(US_STATES);

const createBusinessAccountSchema = z
  .object({
    businessName: z
      .string()
      .min(1, "Business name is required")
      .max(128, "Business name must be at most 128 characters"),
    businessEmail: z.email("Invalid business email address"),
    categories: z.array(z.string()).min(1, "At least one category is required").max(3, "Maximum 3 categories allowed"),
    address: z
      .object({
        address: z.string().max(128, "Address must be at most 128 characters").optional(),
        aptSuiteOther: z.string().max(64, "Apt/Suite/Other must be at most 64 characters").optional(),
        city: z.string().min(1, "City is required").max(64, "City must be at most 64 characters"),
        state: z.string().min(1, "State is required").max(64, "State must be at most 64 characters"),
        zipCode: z.string().min(1, "ZIP code is required").max(16, "ZIP code must be at most 16 characters"),
        country: z.string().min(1, "Country is required")
      })
      .optional(),
    firstName: nameValidation,
    lastName: nameValidation,
    accountEmail: z.email("Invalid account email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(128, "Password must be at most 128 characters")
  })
  .refine(
    (data) => {
      if (data.address) {
        if (data.address.country === "Canada") {
          return canadianPostalCodeRegex.test(data.address.zipCode);
        } else if (data.address.country === "United States") {
          return usZipCodeRegex.test(data.address.zipCode);
        }
      }
      return true;
    },
    {
      message: "Invalid postal/ZIP code format",
      path: ["address", "zipCode"]
    }
  )
  .refine(
    (data) => {
      if (data.address) {
        const state = data.address.state;
        if (data.address.country === "Canada") {
          return CANADIAN_PROVINCES_SET.has(state as (typeof CANADIAN_PROVINCES)[number]);
        } else if (data.address.country === "United States") {
          return US_STATES_SET.has(state as (typeof US_STATES)[number]);
        }
      }
      return true;
    },
    {
      message: "Invalid state/province for selected country",
      path: ["address", "state"]
    }
  );

type CreateBusinessAccountBody = z.infer<typeof createBusinessAccountSchema>;

type CreateBusinessAccountResponse = {
  success: true;
  data: {
    businessAccount: BusinessAccount;
  };
};

export const POST = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (request: NextRequest): Promise<NextResponse<CreateBusinessAccountResponse>> => {
    const body = await request.json();

    const validationResult = createBusinessAccountSchema.safeParse(body);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: "Invalid request body",
        details: validationResult.error.issues
      });
    }

    const validatedData: CreateBusinessAccountBody = validationResult.data;

    const businessAccountId = await createBusinessAccount({
      businessName: validatedData.businessName,
      businessEmail: validatedData.businessEmail,
      categories: validatedData.categories,
      address: validatedData.address,
      firstName: validatedData.firstName,
      lastName: validatedData.lastName,
      accountEmail: validatedData.accountEmail,
      password: validatedData.password
    });

    if (!businessAccountId) {
      throw new UnprocessableContentException({
        message: "A business account with this email already exists",
        details: {
          code: "DUPLICATE_EMAIL",
          field: "businessEmail",
          message: "A business account with this email already exists"
        }
      });
    }

    const response: CreateBusinessAccountResponse = {
      success: true,
      data: {
        businessAccount: {
          id: businessAccountId,
          businessName: validatedData.businessName,
          businessEmail: validatedData.businessEmail,
          categories: validatedData.categories,
          address: validatedData.address ?? null,
          firstName: validatedData.firstName,
          lastName: validatedData.lastName,
          accountEmail: validatedData.accountEmail,
          password: validatedData.password,
          phone: null,
          website: null,
          menuLink: null,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      }
    };

    return NextResponse.json(response, { status: 201 });
  })
  .build();
