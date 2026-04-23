"use client";

import { useQueryClient } from "@tanstack/react-query";
import axios, { isAxiosError } from "axios";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/atoms/button/button";
import { Field } from "@/components/atoms/field/field";
import { FieldError } from "@/components/atoms/field/field-error";
import { FieldGroup } from "@/components/atoms/field/field-group";
import { FieldLabel } from "@/components/atoms/field/field-label";
import { Input } from "@/components/atoms/input/input";
import { TermsPrivacyText } from "@/components/molecules/terms-privacy-text/terms-privacy-text";
import { useBusinessLoginForm } from "./use-business-login-form";

function BusinessLoginForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [serverError, setServerError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useBusinessLoginForm();

  const onSubmit = handleSubmit(async (data) => {
    try {
      setIsLoading(true);
      setServerError(null);

      await axios.post("/api/business-accounts/login", {
        accountEmail: data.email,
        password: data.password
      });

      // Clear all cached queries for the previous business account
      queryClient.clear();

      router.push("/biz/dashboard");
      router.refresh();
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 401) {
        setServerError("Invalid email or password");
      } else {
        setServerError("An error occurred. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  });

  return (
    <div className="flex flex-col px-10">
      <div className="mx-auto flex min-h-full w-full max-w-[1400px] flex-1 items-center justify-center">
        <div className="w-full max-w-sm space-y-8">
          <div className="pt-8">
            <h2 className="text-center text-3xl font-semibold">Welcome back</h2>
            <TermsPrivacyText />
          </div>
          <form className="space-y-6" onSubmit={onSubmit} data-testid="business-login-form">
            <FieldGroup>
              <Field data-invalid={!!errors.email}>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="Email"
                  autoComplete="email"
                  autoFocus
                  aria-invalid={!!errors.email}
                  data-testid="business-login-email-input"
                  {...register("email")}
                />
                {errors.email && <FieldError>{errors.email.message}</FieldError>}
              </Field>

              <Field data-invalid={!!errors.password}>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input
                  id="password"
                  type="password"
                  placeholder="Password"
                  autoComplete="current-password"
                  aria-invalid={!!errors.password}
                  data-testid="business-login-password-input"
                  {...register("password")}
                />
                {errors.password && <FieldError>{errors.password.message}</FieldError>}
              </Field>
            </FieldGroup>

            {serverError && (
              <div className="rounded-md bg-red-50 p-4" data-testid="login-server-error">
                <p className="text-sm text-red-800">{serverError}</p>
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              size="xl"
              className="w-full px-4 font-bold"
              disabled={isLoading}
              data-testid="business-login-submit-button"
            >
              {isLoading ? "Logging in..." : "Log In"}
            </Button>
          </form>

          <div className="text-center text-sm text-gray-600">
            Don&apos;t have an account?{" "}
            <NextLink href="/biz/claim" className="font-semibold text-blue-600 hover:text-blue-500">
              Claim your business on Deld
            </NextLink>
          </div>
        </div>
      </div>
    </div>
  );
}

export { BusinessLoginForm };
