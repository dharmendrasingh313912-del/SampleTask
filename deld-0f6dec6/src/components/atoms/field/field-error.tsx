import { type ComponentProps, useMemo } from "react";
import { cn } from "@/utils/shadcn/cn";

interface FieldErrorProps extends ComponentProps<"div"> {
  errors?: { message: string }[];
}

function FieldError(props: FieldErrorProps) {
  const { className, children, errors, ...rest } = props;

  const content = useMemo(() => {
    if (children) {
      return children;
    }

    if (!errors || errors.length === 0) {
      return null;
    }

    const uniqueErrors: { message: string }[] = [...new Map(errors.map((error) => [error.message, error])).values()];

    if (uniqueErrors.length === 1) {
      return uniqueErrors[0]!.message;
    }

    return (
      <ul className="ml-4 flex list-disc flex-col gap-1">
        {uniqueErrors.map((error, index) => error?.message && <li key={index}>{error.message}</li>)}
      </ul>
    );
  }, [children, errors]);

  if (!content) {
    return null;
  }

  return (
    <div
      role="alert"
      data-slot="field-error"
      className={cn("text-destructive -mt-1.5 text-sm font-normal", className)}
      {...rest}
    >
      {content}
    </div>
  );
}

export { FieldError, type FieldErrorProps };
