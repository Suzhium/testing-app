import { Progress } from "@/components/ui/progress";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import type { FC } from "react";

type BlockPercentageProps = {
  percentage: number;
  className?: string;
  color?: "black" | "white";
};

const BlockPercentage: FC<BlockPercentageProps> = ({ percentage, className, color = "black" }) => {
  const roundPercentage = Math.round(percentage);

  return (
    <div className="flex flex-row items-center gap-2 w-full">
      <Progress value={roundPercentage} className={cn("h-1 w-full bg-neutral-n0 flex-1", className)} />

      <Text variant="caption" className={cn("font-medium", color === "white" && "text-white")}>
        {roundPercentage}%
      </Text>
    </div>
  );
};

export default BlockPercentage;
