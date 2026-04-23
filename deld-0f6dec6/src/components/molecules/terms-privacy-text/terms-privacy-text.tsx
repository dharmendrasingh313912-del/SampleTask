import NextLink from "next/link";
import { cn } from "@/utils/shadcn/cn";

type TermsPrivacyTextProps = {
  align?: "left" | "center" | "right";
};

function TermsPrivacyText({ align = "center" }: TermsPrivacyTextProps) {
  return (
    <p
      className={cn("mt-4 text-xs font-medium", {
        "text-left": align === "left",
        "text-center": align === "center",
        "text-right": align === "right"
      })}
    >
      By continuing, you agree to Deld&apos;s{" "}
      <NextLink href="#" className="text-sky-800">
        Terms of Service
      </NextLink>{" "}
      and acknowledge Deld&apos;s{" "}
      <NextLink href="#" className="text-sky-800">
        Privacy Policy
      </NextLink>
      .
    </p>
  );
}

export { TermsPrivacyText };
