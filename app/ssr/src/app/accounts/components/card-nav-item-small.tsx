import { Icon, IconProps } from "@/components/icon";
import { Text } from "@/components/ui/text";
import type { FC } from "react";
import { TMenuItem } from "./consts";

type CardNavItemSmallProps = {
  item: TMenuItem;
  iconProps?: IconProps;
};

const CardNavItemSmall: FC<CardNavItemSmallProps> = ({ item, iconProps }) => {
  return (
    <div className="p-3 bg-neutral-n200 rounded-lg flex flex-col items-start gap-1">
      <Icon variant="filled" size="lg" className="text-primary-p500" {...iconProps}>
        {item.icon}
      </Icon>

      <Text variant="body" className="font-medium">
        {item.label}
      </Text>
    </div>
  );
};

export default CardNavItemSmall;
