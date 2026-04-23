import "server-only";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import type { ReactNode } from "react";
import { primaryFont, secondaryFont } from "@/config/fonts/fonts";
import { checkSession } from "@/services/auth/check-session";
import { RootProviders } from "./root-providers";

export type RootLayoutProps = Readonly<{ children: ReactNode }>;

export async function RootLayout(props: RootLayoutProps) {
  const { children } = props;
  const user = await checkSession.cached();

  return (
    <html lang="pl" className={`${primaryFont.variable} ${secondaryFont.variable} antialiased`}>
      <body>
        <NuqsAdapter>
          <RootProviders user={user}>{children}</RootProviders>
        </NuqsAdapter>
      </body>
    </html>
  );
}
