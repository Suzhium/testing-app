import { cn } from "@/lib/utils";
import type { FC } from "react";
import { Text } from "./ui/text";

type HeaderMobileTitleProps = {
  className?: string;
  title: string;
};

const HeaderMobileTitle: FC<HeaderMobileTitleProps> = ({ className, title }) => {
  return (
    <header className={cn("bg-neutral-n0 h-16 p-4", "sticky top-0 left-0 right-0 z-20", className)}>
      <Text variant="h4">{title}</Text>
    </header>
  );
};

export default HeaderMobileTitle;
