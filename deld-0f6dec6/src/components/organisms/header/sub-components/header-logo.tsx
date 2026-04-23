import NextImage from "next/image";
import NextLink from "next/link";
import logo from "@/assets/logo.svg";

function HeaderLogo() {
  return (
    <div className="flex items-center justify-start">
      <NextLink href="/" data-testid="header-logo-link">
        <NextImage src={logo} width={80} height={40} alt="Deld logo" />
      </NextLink>
    </div>
  );
}

export { HeaderLogo };
