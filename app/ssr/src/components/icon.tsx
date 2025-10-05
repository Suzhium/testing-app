import { Slot } from "@radix-ui/react-slot";
import { type VariantProps, cva } from "class-variance-authority";
import type * as React from "react";

import { cn } from "@/lib/utils";

const iconVariants = cva("", {
  variants: {
    weight: {
      thin: "thin",
      extralight: "extralight",
      light: "light",
      normal: "normal",
      medium: "medium",
      semibold: "semibold",
      bold: "bold",
    },
    size: {
      xs: "xs", // 16px
      sm: "sm", // 20px
      md: "md", // 24px
      lg: "lg", // 28px
      xl: "xl", // 32px
      "2xl": "2xl", // 40px
      "3xl": "3xl", // 48px
      "4xl": "4xl", // 56px
    },
    variant: {
      filled: "filled",
      outlined: "outlined",
    },
  },
  defaultVariants: {
    weight: "extralight",
    size: "md",
    variant: "outlined",
  },
});

export type IconProps = React.ComponentProps<"span"> &
  VariantProps<typeof iconVariants> & {
    asChild?: boolean;
  };

function Icon({ className, weight, size, variant, asChild = false, ...props }: IconProps) {
  const Comp = asChild ? Slot : "span";
  const dd = `icon-${iconVariants({ weight, size, variant }).split(" ").join("-")}`;

  return <Comp data-slot="span" className={cn("material-symbols-outlined", dd, className)} {...props} />;
}

export { Icon, iconVariants };
