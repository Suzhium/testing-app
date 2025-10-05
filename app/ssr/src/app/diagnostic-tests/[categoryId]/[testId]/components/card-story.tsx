import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { TTestStory } from "@/types/diagnostic-tests";
import type { FC } from "react";

type CardStoryProps = {
  className?: string;
} & TTestStory;

const CardStory: FC<CardStoryProps> = ({ name, description, imagePath, className }) => {
  return (
    <div className={cn("bg-neutral-n0 p-5 rounded-xl flex flex-col justify-between gap-5 select-none", className)}>
      <Text variant="body" className="italic">
        {description}
      </Text>

      <div className="flex flex-row items-center gap-4">
        <img src={imagePath} alt={name} className="w-12" />
        <Text variant="subheading">{name}</Text>
      </div>
    </div>
  );
};

export default CardStory;
