import { Slot } from "@radix-ui/react-slot";
import { type VariantProps, cva } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const DESCRIPTION_DEFAULT_TAG = "p";

const textVariants = cva("", {
  variants: {
    variant: {
      display:
        "scroll-m-20 text-foreground font-serif font-bold text-[34px] leading-[120%] tracking-[0%] md:text-[40px] md:leading-[130%] md:tracking-[0%]",
      h1: "scroll-m-20 text-foreground font-sans font-bold text-[30px] leading-[140%] tracking-[0%] md:text-[40px] md:leading-[130%] md:tracking-[0%]",
      h2: "scroll-m-20 text-foreground font-sans font-bold text-[28px] leading-[140%] tracking-[0%] md:text-[38px] md:leading-[130%] md:tracking-[0%]",
      h3: "scroll-m-20 text-foreground font-sans font-bold text-[26px] leading-[140%] tracking-[0%] md:text-[32px] md:leading-[130%] md:tracking-[0%]",
      h4: "scroll-m-20 text-foreground font-sans font-bold text-[24px] leading-[140%] tracking-[0%] md:text-[28px] md:leading-[130%] md:tracking-[0%]", // Also known as title1
      h5: "scroll-m-20 text-foreground font-sans font-bold text-[22px] leading-[140%] tracking-[0%] md:text-[24px] md:leading-[130%] md:tracking-[0%]", // Also known as title2
      h6: "scroll-m-20 text-foreground font-sans font-bold text-[20px] leading-[140%] tracking-[0%] md:text-[22px] md:leading-[130%] md:tracking-[0.5px]",
      subheading:
        "scroll-m-20 text-foreground font-sans font-semibold text-[17px] leading-[130%] tracking-[0.5px] md:text-[18px] md:leading-[130%] md:tracking-[0.5px]",
      subheading2:
        "scroll-m-20 text-foreground font-sans font-semibold text-[16px] leading-[140%] tracking-[0.75px] md:text-[16px] md:leading-[130%] md:tracking-[1px]",

      buttonText:
        "scroll-m-20 text-foreground font-sans font-semibold text-[15px] leading-[150%] tracking-[1px] md:text-[16px] md:leading-[150%] md:tracking-[1px]",
      altButtonText:
        "scroll-m-20 text-foreground font-sans font-semibold text-[15px] leading-[150%] tracking-[1px] md:text-[16px] md:leading-[150%] md:tracking-[1px] underline",

      subtitle:
        "scroll-m-20 text-foreground font-sans font-normal text-[15px] leading-[160%] tracking-[0.1px] md:text-[16px] md:leading-[160%] md:tracking-[0.1px]",
      subtitle2:
        "scroll-m-20 text-foreground font-sans font-normal text-[13px] leading-[140%] tracking-[0.5px] md:text-[14px] md:leading-[140%] md:tracking-[0.5px]",
      body: "scroll-m-20 text-foreground font-sans font-normal text-[15px] leading-[150%] tracking-[0.5px] md:text-[16px] md:leading-[150%] md:tracking-[0.5px]",
      body2:
        "scroll-m-20 text-foreground font-sans font-normal text-[13px] leading-[140%] tracking-[0.5px] md:text-[14px] md:leading-[140%] md:tracking-[0.5px]",
      caption:
        "text-foreground font-sans font-normal text-[11px] leading-[135%] tracking-[0.4px] md:text-[12px] md:leading-[100%] md:tracking-[0.4px]",
      overline:
        "text-foreground font-sans font-normal text-[9px] leading-[100%] tracking-[1.25px] md:text-[10px] md:leading-[100%] md:tracking-[1.25px] uppercase",
    },
  },
  defaultVariants: {
    variant: "body",
  },
});

export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement>, VariantProps<typeof textVariants> {
  asChild?: boolean;
  as?: string;
}

/**
 * A `Text` component that renders a text element with the specified variant and className.
 * This component is already matched with the design system.
 *
 * https://www.figma.com/design/IdoaplIy9k3d1DMeTvIhio/Zora-Health-Website?node-id=1555-11630&t=OOOZ1igxffAx9azR-0
 *
 * @param {TextProps} props - The properties for the Text component.
 * @param {string} [props.className] - Additional class names to apply to the text element.
 * @param {string} [props.variant] - The variant of the text element, which determines its styling.
 * @param {boolean} [props.asChild=false] - If true, the component will render a `Slot` instead of the default tag.
 * @param {React.ElementType} [props.as=DESCRIPTION_DEFAULT_TAG] - The HTML tag or React component to render as the text element.
 * @param {React.Ref<HTMLParagraphElement>} ref - The ref to be forwarded to the text element.
 * @returns {JSX.Element} The rendered text element.
 */
const Text = React.forwardRef<HTMLParagraphElement, TextProps>(
  ({ className, variant, asChild = false, as = DESCRIPTION_DEFAULT_TAG, ...props }, ref) => {
    const Comp = asChild ? Slot : as;
    return <Comp className={cn(textVariants({ variant, className }))} ref={ref} {...props} />;
  },
);

Text.displayName = "Text";

export { Text, textVariants };
