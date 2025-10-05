import { Icon } from "@/components/icon";
import { Text } from "@/components/ui/text";
import type { FC } from "react";
import { TMenuItem } from "./consts";

type CardNavItemProps = {
  item: TMenuItem;
};

const CardNavItem: FC<CardNavItemProps> = ({ item }) => {
  return (
    <div className="bg-neutral-n0 px-4 py-3 rounded-lg flex flex-col items-start gap-2 border border-neutral-n500 h-full">
      <Icon size="xl" className="text-neutral-n700">
        {item.icon}
      </Icon>

      <div className="flex flex-col gap-1 items-stretch">
        <Text variant="body" className="font-semibold !tracking-[0.1px]">
          {item.label}
        </Text>

        {item.description && <Text variant="body2">{item.description}</Text>}
      </div>
    </div>
  );
};

export default CardNavItem;
