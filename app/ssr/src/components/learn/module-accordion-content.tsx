import { cn } from "@/lib/utils";
import { AccordionContentProps } from "@radix-ui/react-accordion";
import type { FC } from "react";
import { AccordionContent } from "../ui/accordion";

type ModuleAccordionContentProps = AccordionContentProps;

const ModuleAccordionContent: FC<ModuleAccordionContentProps> = ({ children, className, ...props }) => {
  return (
    <AccordionContent className={cn("mt-4 p-0", className)} {...props}>
      {children}
    </AccordionContent>
  );
};

export default ModuleAccordionContent;
