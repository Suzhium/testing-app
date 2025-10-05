import { Icon } from "@/components/icon";
import { Text, TextProps } from "@/components/ui/text";
import { formatDuration } from "@/lib/number";
import { cn } from "@/lib/utils";
import type { FC } from "react";

type BlockStatsProps = {
  alreadyStart?: boolean;
  className?: string;
  color?: "white" | "black" | "gray";
  duration: number;
  moduleLabelSingle?: string;
  moduleLabelPlural?: string;
  noOfModules: number;
  textVariant?: TextProps["variant"];
};

const BlockStats: FC<BlockStatsProps> = ({
  alreadyStart = false,
  className,
  color = "black",
  duration,
  moduleLabelSingle = "Module",
  moduleLabelPlural = "Modules",
  noOfModules,
  textVariant = "body2",
}) => {
  return (
    <div className={cn("flex flex-row items-center gap-4", className)}>
      <div className="flex flex-row items-center gap-1">
        <Icon weight="light" size="md" className={cn(color === "white" && "text-white", color === "gray" && "text-neutral-n700")}>
          book_2
        </Icon>

        <Text
          variant={textVariant}
          className={cn("font-medium line-clamp-1", color === "white" && "text-white", color === "gray" && "text-neutral-n700")}
        >
          {noOfModules} {noOfModules > 1 ? moduleLabelPlural : moduleLabelSingle} {alreadyStart && "remaining"}
        </Text>
      </div>

      {duration >= 0 && (
        <div className="flex flex-row items-center gap-1">
          <Icon weight="light" size="md" className={cn(color === "white" && "text-white", color === "gray" && "text-neutral-n700")}>
            schedule
          </Icon>

          <Text
            variant={textVariant}
            className={cn("font-medium line-clamp-1", color === "white" && "text-white", color === "gray" && "text-neutral-n700")}
          >
            {formatDuration(duration)} {alreadyStart && "left"}
          </Text>
        </div>
      )}
    </div>
  );
};

export default BlockStats;
