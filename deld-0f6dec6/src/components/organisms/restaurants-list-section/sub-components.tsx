import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type SectionRootProps = ComponentProps<"section">;

function SectionRoot(props: SectionRootProps) {
  const { className, ...rest } = props;
  return (
    <section {...rest} className={cn("my-6 ml-5 shrink-0 basis-[720px] 2xl:ml-10 2xl:basis-[968px]", className)} />
  );
}

export { SectionRoot, type SectionRootProps };
