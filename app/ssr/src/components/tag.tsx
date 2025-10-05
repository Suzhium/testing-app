"use client";
import { type VariantProps, cva } from "class-variance-authority";
import React from "react";
import { Text } from "./ui/text";

export type TagProps = React.ComponentProps<"div"> &
  VariantProps<typeof tagVariants> &
  React.ComponentProps<"input"> & {
    asChild?: boolean;
    mode?: "default" | "clearable" | "counter";
    onClear?: () => void;
    counterMaxLength?: number;
  };

const tagVariants = cva("rounded select-none", {
  variants: {
    size: {
      rg: "bg-primary-p100 px-2 py-0.5 desktop:px-1.5 desktop:py-1 text-primary-p800",
      sm: "bg-primary-p100 px-1 py-0.5 desktop:px-1 desktop:py-0.5 text-primary-p500",
    },
  },
  defaultVariants: {
    size: "rg",
  },
});

function Tag({ className, size, asChild = false, ...props }: TagProps) {
  return (
    <Text asChild>
      <span data-slot="div" className={tagVariants({ size, className })}>
        {props.children}
      </span>
    </Text>
  );
}

export { Tag, tagVariants };
