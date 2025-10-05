import { cn } from "@/lib/utils";
import { AccordionMultipleProps, AccordionSingleProps } from "@radix-ui/react-accordion";
import type { FC } from "react";
import { Accordion } from "../ui/accordion";

type ModuleAccordionProps = AccordionMultipleProps | AccordionSingleProps;

const ModuleAccordion: FC<ModuleAccordionProps> = ({ children, className, ...props }) => {
  return (
    <Accordion className={cn("flex flex-col gap-4", className)} {...props}>
      {children}
    </Accordion>
  );
};

export default ModuleAccordion;
