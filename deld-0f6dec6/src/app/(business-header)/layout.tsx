import type { ReactNode } from "react";
import { RootShell } from "@/components/shells/root-shell/root-shell";

export type BusinessHeaderLayoutProps = Readonly<{
  children: ReactNode;
  header: ReactNode;
}>;

export default function BusinessHeaderLayout(props: BusinessHeaderLayoutProps) {
  const { children, header } = props;

  return (
    <RootShell header={header} hideFooter>
      {children}
    </RootShell>
  );
}
