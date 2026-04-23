import type { ReactNode } from "react";
import { Footer } from "../../organisms/footer/footer";

type RootShellProps = {
  children: ReactNode;
  header?: ReactNode;
  hideFooter?: boolean;
};

function RootShell(props: RootShellProps) {
  const { children, header, hideFooter = false } = props;

  return (
    <div className="flex min-h-screen w-full flex-col">
      {header}
      <div className="flex flex-1 flex-col">{children}</div>
      {!hideFooter && <Footer />}
    </div>
  );
}

export { RootShell, type RootShellProps };
