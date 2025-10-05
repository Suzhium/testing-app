import Image from "@/components/image";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import type { FC } from "react";

type CardStoryProps = {
  content: string;
  sender: string;
  imagePath?: string;
  className?: string;
};

const CardStory: FC<CardStoryProps> = ({ content, sender, imagePath, className }) => {
  return (
    <div className={cn("bg-neutral-n200 p-5 rounded-xl flex flex-col justify-between gap-5 h-full select-none", className)}>
      <Text variant="body" className="italic">
        {content}
      </Text>

      <div className="flex items-center gap-4">
        <Image hideIfEmpty src={imagePath || ""} alt={sender} className="rounded-full size-12" />

        <Text variant="subheading">{sender}</Text>
      </div>
    </div>
  );
};

export default CardStory;
