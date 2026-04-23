"use client";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { enableMapSet, setUseStrictShallowCopy } from "immer";
import type { ReactNode } from "react";
import { Toaster } from "react-hot-toast";
import { getQueryClient } from "@/config/tanstack-query/get-query-client";
import { toastOptions } from "@/config/toasts/options";
import { AuthDialogProvider } from "@/contexts/auth-dialog-context";
import { RestaurantsSearchProvider } from "@/contexts/restaurants-search-context";
import { UserProvider } from "@/contexts/user-context";
import type { User } from "@/models/users/user";

enableMapSet();
setUseStrictShallowCopy("class_only");

type RootProvidersProps = {
  children: ReactNode;
  user: User | null;
};

function RootProviders(props: RootProvidersProps) {
  const { children, user } = props;
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <UserProvider user={user}>
        <AuthDialogProvider>
          <RestaurantsSearchProvider>
            <Toaster toastOptions={toastOptions} />
            {children}
          </RestaurantsSearchProvider>
        </AuthDialogProvider>
      </UserProvider>

      {process.env.NEXT_PUBLIC_SHOW_QUERY_DEVTOOLS === "true" && <ReactQueryDevtools />}
    </QueryClientProvider>
  );
}

export { RootProviders, type RootProvidersProps };
