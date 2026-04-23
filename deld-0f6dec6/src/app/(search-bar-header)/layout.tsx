import type { ReactNode } from "react";
import { RootShell } from "@/components/shells/root-shell/root-shell";

export type SearchBarHeaderLayoutProps = Readonly<{
  children: ReactNode;
  header: ReactNode;
}>;

export default function SearchBarHeaderLayout(props: SearchBarHeaderLayoutProps) {
  const { children, header } = props;

  return <RootShell header={header}>{children}</RootShell>;
}
