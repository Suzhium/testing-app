"use client";

import React, { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";
import { type VariantProps, cva } from "class-variance-authority";
import { Text } from "./ui/text";

const DESCRIPTION_DEFAULT_TAG = "div";

export type ChipProps = React.ComponentProps<"div"> &
  VariantProps<typeof chipVariants> & {
    asChild?: boolean;
    as?: string;
    parentClassName?: string;
    textClassName?: string;
    label: string | ReactNode;
    trailingIcon?: React.ReactNode;
    leadingIcon?: React.ReactNode;
  };

const chipVariants = cva("flex items-center gap-3", {
  variants: {
    variant: {
      outlined: "rounded-lg bg-neutral-n0 border border-neutral-n500 px-3 py-1.5 active:bg-neutral-n100 border-neutral-n500",
      filled: "rounded bg-neutral-n300 px-3 py-2",
    },
  },
  defaultVariants: {
    variant: "outlined",
  },
});

function Chip({
  className,
  variant,
  parentClassName,
  textClassName,
  asChild = false,
  as = DESCRIPTION_DEFAULT_TAG,
  label,
  trailingIcon,
  ...props
}: ChipProps) {
  const Comp = asChild ? Slot : as;
  const ariaLabel = typeof label === "string" ? label : undefined;
  const asElement = typeof label === "string" ? "span" : "div";

  return (
    <div className={cn("group inline-block", parentClassName)}>
      <Comp {...props} className={chipVariants({ variant, className })}>
        <Text as={asElement} variant="body2" className={textClassName} aria-label={ariaLabel} title={ariaLabel}>
          {label}
        </Text>

        {trailingIcon && trailingIcon}
      </Comp>
    </div>
  );
}

export { Chip, chipVariants };
