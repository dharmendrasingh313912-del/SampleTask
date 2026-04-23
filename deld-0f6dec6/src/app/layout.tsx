import "./globals.css";
import type { Metadata, Viewport } from "next";

export const viewport: Viewport = {
  colorScheme: "light"
};

export const metadata: Metadata = {
  title: "Deld",
  description: "User Reviews and Recommendations of Best Restaurants and More at Deld"
};

export { RootLayout as default } from "@/components/layouts/root-layout/root-layout";
