import { Icon, IconProps } from "@/components/icon";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import type { FC } from "react";
import { TMenuItem } from "./consts";

type CardNavListItemProps = {
  item: TMenuItem;
  index: number;
  iconProps?: IconProps;
  hideRightArrow?: boolean;
};

const CardNavListItem: FC<CardNavListItemProps> = ({ item, index, iconProps, hideRightArrow = false }) => {
  return (
    <div className={cn("pl-3 pr-1", index > 0 && "border-t border-neutral-n400")}>
      <div className="flex flex-row items-center gap-2">
        <div className="flex-none py-2.5 leading-0">
          <Icon variant="filled" size="lg" className="text-neutral-n700" {...iconProps}>
            {item.icon}
          </Icon>
        </div>

        <div className="flex-1">
          <Text variant="body">{item.label}</Text>
        </div>

        {!hideRightArrow && (
          <div className="flex-none p-2.5 leading-0">
            <Icon variant="outlined" size="lg" className="text-neutral-n700 ml-auto">
              chevron_right
            </Icon>
          </div>
        )}
      </div>
    </div>
  );
};

export default CardNavListItem;
