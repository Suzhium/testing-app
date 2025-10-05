import { Slot } from "@radix-ui/react-slot";
import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";
import clsx from "clsx";
import * as React from "react";

import { cn } from "@/lib/utils";

import ShowIf from "../show-if";

import styles from "./button.module.scss";

const buttonVariants = cva(styles.button, {
  variants: {
    variant: {
      filled: styles.button__variant__filled,
      filled_b2b: styles.button__variant__filled__b2b,
      ghost: styles.button__variant__ghost,
      outlined: styles.button__variant__outlined,
      outlined_b2b: styles.button__variant__outlined__b2b,
    },
    size: {
      default: styles.button__size__default,
      lg: styles.button__size__lg,
      icon: styles.button__size__icon,
    },
  },
  defaultVariants: {
    variant: "filled",
    size: "default",
  },
});
export type ButtonVariants = typeof buttonVariants;
export type ButtonVariantName = "filled" | "ghost" | "outlined";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<ButtonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, loading = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props}>
        <>
          <ShowIf condition={loading}>
            <svg className={clsx(styles.spin, className)} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className={styles.spin_circle} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path
                className={styles.spin_path}
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          </ShowIf>

          <ShowIf condition={!loading}>{children}</ShowIf>
        </>
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
