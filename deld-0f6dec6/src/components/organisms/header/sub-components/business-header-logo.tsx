import NextImage from "next/image";
import NextLink from "next/link";
import logo from "@/assets/logo.svg";

function BusinessHeaderLogo() {
  return (
    <div className="flex items-center justify-start">
      <NextLink href="/biz/dashboard" data-testid="business-header-logo-link">
        <NextImage src={logo} width={80} height={40} alt="Deld logo" loading={"eager"} />
      </NextLink>
    </div>
  );
}

export { BusinessHeaderLogo };
