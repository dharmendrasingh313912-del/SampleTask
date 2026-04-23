import { clsx } from "clsx";
import type { ComponentProps } from "react";
import styles from "./styles.module.css";

export type LoadingDotsProps = ComponentProps<"div">;

function LoadingDots(props: LoadingDotsProps) {
  const { className, ...rest } = props;

  return <div {...rest} className={clsx(styles["spinner"], className)} />;
}

export { LoadingDots };
