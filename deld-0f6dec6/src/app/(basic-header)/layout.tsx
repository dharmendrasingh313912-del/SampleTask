import type { ReactNode } from "react";
import { RootShell } from "@/components/shells/root-shell/root-shell";

export type BasicHeaderLayoutProps = Readonly<{
  children: ReactNode;
  header: ReactNode;
}>;

export default function BasicHeaderLayout(props: BasicHeaderLayoutProps) {
  const { children, header } = props;

  return <RootShell header={header}>{children}</RootShell>;
}
