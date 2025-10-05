import { cn } from "@/lib/utils";
import { AccordionItemProps } from "@radix-ui/react-accordion";
import type { FC } from "react";
import { AccordionItem } from "../ui/accordion";

type ModuleAccordionItemProps = AccordionItemProps & {
  children: React.ReactNode;
};

const ModuleAccordionItem: FC<ModuleAccordionItemProps> = ({ children, className, ...props }) => {
  return (
    <AccordionItem className={cn("bg-neutral-n0 p-4 rounded-lg", className)} {...props}>
      {children}
    </AccordionItem>
  );
};

export default ModuleAccordionItem;
