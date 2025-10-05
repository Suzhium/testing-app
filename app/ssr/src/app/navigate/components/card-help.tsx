import ListItemHelp from "@/components/learn/list-item-help";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import type { FC } from "react";

type CardHelpProps = {
  title: string;
  titleMobile: string;
  points: string[];
  highlight?: boolean;
  imageUrl: string;
};

const CardHelp: FC<CardHelpProps> = ({ title, titleMobile, points, highlight = false, imageUrl }) => {
  return (
    <div className={cn("bg-neutral-n0 rounded-xl flex flex-col gap-4 p-5 border border-white", highlight && "!bg-primary-p50 !border-primary-p400")}>
      <div className="flex flex-row items-center gap-5">
        <div className="flex-none">
          <img alt="" src={imageUrl} className="rounded-full size-[68px] desktop:size-20" />
        </div>
        <Text variant="h6">
          <span className="hidden desktop:inline-block">{title}</span>
          <span className="inline-block desktop:hidden">{titleMobile}</span>
        </Text>
      </div>

      <div>
        <ul className="flex flex-col gap-4">
          {points.map((point) => (
            <ListItemHelp key={point} highlight={highlight}>
              {point}
            </ListItemHelp>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CardHelp;
