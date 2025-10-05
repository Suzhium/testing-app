import { cn } from "@/lib/utils";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { FC } from "react";
import { Icon } from "../icon";

type ModuleAccordionTriggerProps = AccordionPrimitive.AccordionTriggerProps;

const ModuleAccordionTrigger: FC<ModuleAccordionTriggerProps> = ({ children, className, ...props }) => {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "cursor-pointer focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md text-left text-sm font-medium transition-all outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>div.icon]:rotate-180",
          className,
        )}
        {...props}
      >
        {children}

        <div className="icon size-9 inline-flex items-center justify-center transition-all">
          <Icon size="lg">keyboard_arrow_down</Icon>
        </div>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
};

export default ModuleAccordionTrigger;
