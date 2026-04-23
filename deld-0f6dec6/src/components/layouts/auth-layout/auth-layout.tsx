"use client";

import { useRouter } from "next/navigation";
import type { PropsWithChildren } from "react";
import { useEffect } from "react";
import { useAuthDialog } from "@/contexts/auth-dialog-context";
import { useUser } from "@/contexts/user-context";

type AuthLayoutProps = PropsWithChildren;

function AuthLayout({ children }: AuthLayoutProps) {
  const router = useRouter();
  const userContext = useUser();
  const { openLogin } = useAuthDialog();

  useEffect(() => {
    if (!userContext.logged) {
      router.push("/");
      openLogin();
    }
  }, [userContext.logged, router, openLogin]);

  if (!userContext.logged) {
    return null;
  }

  return <>{children}</>;
}

export { AuthLayout, type AuthLayoutProps };
