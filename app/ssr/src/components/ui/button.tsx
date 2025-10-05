import { Slot } from "@radix-ui/react-slot";
import { type VariantProps, cva } from "class-variance-authority";
import type * as React from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  cn(
    "cursor-pointer select-none inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-[0.9375rem] md:text-[1rem] transition-[color,box-shadow] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  ),
  {
    variants: {
      variant: {
        // Zora B2C
        default: cn(
          "border shadow-xs",
          "bg-primary-p500 border-primary-p500 text-neutral-n0",
          "hover:bg-primary-p600 hover:border-primary-p600 hover:text-neutral-n0",
          "active:bg-primary-p700 active:border-primary-p700 active:text-neutral-n0",
          "disabled:bg-primary-p400 disabled:border-primary-p400 disabled:text-neutral-n200",
        ),
        secondary: cn(
          "border shadow-xs",
          "bg-neutral-n0 border-primary-p500 text-primary-p500",
          "hover:bg-primary-p50 hover:border-primary-p500 hover:text-primary-p500",
          "active:bg-primary-p100 active:border-primary-p600 active:text-primary-p600",
          "disabled:bg-neutral-n100 disabled:border-primary-p400 disabled:text-primary-p400",
        ),
        secondary_grey: cn(
          "border shadow-xs",
          "bg-neutral-n0 border-neutral-n550 text-neutral-n700",
          "hover:bg-neutral-n100 hover:border-neutral-n600 hover:text-neutral-n800",
          "active:bg-neutral-n200 active:border-neutral-n700 active:text-neutral-n900",
          "disabled:bg-neutral-n0 disabled:border-neutral-n500 disabled:text-neutral-n600",
        ),
        tertiary: cn(
          "bg-transparent border-transparent text-primary-p500 !rounded-8",
          "hover:bg-neutral-n300 hover:text-primary-p500",
          "active:bg-neutral-n400 active:text-primary-p600",
          "disabled:bg-transparent disabled:text-neutral-n600",
        ),
        tertiary_2: cn(
          "underline-offset-4 !px-0",
          "bg-transparent border-transparent text-primary-p500",
          "hover:underline hover:text-primary-p500",
          "active:underline active:text-primary-p600",
          "disabled:text-neutral-n600",
        ),

        // Zora B2B
        b2b_default: cn(
          "border shadow-xs",
          "bg-secondary-s800 border-secondary-s800 text-neutral-n0",
          "hover:bg-secondary-s900 hover:border-secondary-s900 hover:text-neutral-n0",
          "active:bg-secondary-s950 active:border-secondary-s950 active:text-neutral-n0",
          "disabled:bg-secondary-s600 disabled:border-secondary-s600 disabled:text-neutral-n200",
        ),
        b2b_secondary: cn(
          "border shadow-xs",
          "bg-neutral-n0 border-secondary-s800 text-secondary-s800",
          "hover:bg-secondary-s100 hover:border-secondary-s800 hover:text-secondary-s800",
          "active:bg-secondary-s200 active:border-secondary-s900 active:text-secondary-s900",
          "disabled:bg-neutral-n100 disabled:border-secondary-s600 disabled:text-secondary-s600",
        ),
        b2b_tertiary: cn(
          "bg-transparent border-transparent text-secondary-s800",
          "hover:bg-neutral-n300 hover:text-secondary-s800",
          "active:bg-neutral-n400 active:text-secondary-s900",
          "disabled:bg-transparent disabled:text-neutral-n600",
        ),
        b2b_tertiary_2: cn(
          "underline-offset-4 !px-0",
          "bg-transparent border-transparent text-secondary-s800",
          "hover:underline hover:text-secondary-s800",
          "active:underline active:text-secondary-s900",
          "disabled:bg-transparent disabled:text-neutral-n600",
        ),

        // Zora Icon
        icon: cn(
          "rounded-full",
          "bg-neutral-n0 text-neutral-n700",
          "hover:bg-neutral-n200",
          "active:bg-neutral-n300",
          "disabled:bg-neutral-n200 disabled:text-[#D9D9D9]",
        ),
        icon_primary: cn(
          "border rounded-full",
          "bg-neutral-n0 border-primary-p500 *:!text-primary-p500",
          "hover:bg-primary-p50 hover:border-primary-p500 hover:*:!text-primary-p500",
          "active:bg-primary-p100 active:border-primary-p500 active:*:!text-primary-p500",
          "disabled:bg-primary-p50 disabled:border-primary-p400 disabled:*:!text-primary-p400",
        ),
        icon_secondary: cn(
          "border rounded-full",
          "bg-neutral-n0 border-neutral-n500 *:!text-neutral-n700",
          "hover:bg-neutral-200 hover:border-neutral-n500 hover:*:!text-neutral-n700",
          "active:bg-neutral-n300 active:border-neutral-n500 active:*:!text-neutral-n700",
          "disabled:bg-neutral-n200 disabled:border-neutral-n500 disabled:*:!text-neutral-n600",
        ),

        // Defaults from Shadcn
        destructive: "bg-red text-neutral-n0 shadow-xs hover:bg-red/90 focus-visible:ring-red/20 dark:focus-visible:ring-red/40",
        ghost: "rounded-full",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-12 !px-4 !py-3 has-[>svg]:px-1 !text-body rounded-4xl font-semibold leading-[150%] tracking-[1px]",
        rg: "h-10 desktop:h-12 !px-3 !py-[8.5] desktop:px-4 desktop:py-3 has-[>svg]:px-1 !text-body rounded-4xl font-semibold leading-[150%] tracking-[1px]",
        sm: "h-9 px-3 py-[7px] has-[>svg]:px-2 has-[>span]:pr-2 gap-1 !text-sm rounded-4xl font-semibold leading-[140%] tracking-[0.5px]",
        xs: "h-7.5 px-2 py-1.25 text-[13px] leading-[140%] tracking-[0.5px] md:text-[14px] md:leading-[140%] md:tracking-[0.5px]",
        icon: "size-9", // Deprecated, use icon_sm
        icon_xs: "size-6", // Icon should be 20px
        icon_sm: "size-9", // Icon should be 24px
        icon_default: "size-11", // Icon should be 32px
        icon_lg: "size-14", // Icon should be 40px
        icon_xl: "size-16", // Icon should be 40px
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      {...(Comp === "button" ? { type: "button" } : {})}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
