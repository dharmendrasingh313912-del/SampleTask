import { type ComponentProps, Fragment, type ReactNode } from "react";
import { cn } from "@/utils/shadcn/cn";

type InfoLineProps = ComponentProps<"div"> & {
  priceRange: string;
  cuisine: string[];
};

function insertBetween<T>(arr: T[], sep: T): T[] {
  return arr.reduce((acc, item, i) => (i === 0 ? [item] : [...acc, sep, item]), [] as T[]);
}

function InfoLine(props: InfoLineProps) {
  const { priceRange, cuisine, className, ...rest } = props;

  const cuisineText = cuisine.join(", ");

  const segments: ReactNode[] = [];
  segments.push(<span>{priceRange}</span>);
  if (cuisineText) {
    segments.push(<span>{cuisineText}</span>);
  }

  const separator = (
    <span data-separator="true" className="text-xs">
      •
    </span>
  );

  const segmentsWithSeparators = insertBetween(segments, separator);

  return (
    <div
      className={cn(
        "[&>*[data-separator]]:font-regular flex items-center gap-1 text-xs leading-[1.125rem] font-normal text-gray-800",
        className
      )}
      {...rest}
    >
      {segmentsWithSeparators.map((item, index) => (
        <Fragment key={index}>{item}</Fragment>
      ))}
    </div>
  );
}

export { InfoLine, type InfoLineProps };
