import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import React from "react";

export const Tip = ({ content, children, className }: React.PropsWithChildren<{ content: string | React.ReactNode; className?: string }>) => {
  const [open, setOpen] = React.useState(false);

  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip open={open}>
        <TooltipTrigger asChild>
          <button
            type="button"
            className={cn("cursor-pointer", className)}
            onClick={() => setOpen(true)}
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
            onTouchStart={() => setOpen(true)}
            onKeyDown={(e) => {
              e.preventDefault();
              e.key === "Enter" && setOpen(!open);
            }}
          >
            {children}
          </button>
        </TooltipTrigger>

        <TooltipContent className={cn("w-2xs", !content ? "hidden" : "")}>
          <span className="inline-block text-[13px] leading-[140%] tracking-[0.5px] desktop:text-[14px] desktop:leading-[140%] desktop:tracking-[0.5px] text-pretty text-white">
            {content}
          </span>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
