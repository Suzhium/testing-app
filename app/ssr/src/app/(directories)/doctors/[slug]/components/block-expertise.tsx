import { Icon, IconProps } from "@/components/icon";
import { Text, TextProps } from "@/components/ui/text";
import type { FC } from "react";

type BlockExpertiseProps = {
  icon: string;
  iconVariant?: IconProps["variant"];
  label: string;
  labelVariant?: TextProps["variant"];
};

const BlockExpertise: FC<BlockExpertiseProps> = ({ icon, iconVariant = "filled", label, labelVariant = "body2" }) => {
  return (
    <div className="flex-1 flex flex-row items-center gap-2">
      <div className="flex-none leading-[0]">
        <Icon variant={iconVariant} size="sm" className="text-neutral-n700">
          {icon}
        </Icon>
      </div>
      <Text as="span" variant={labelVariant} className="flex-1 break-all line-clamp-2" title={label} aria-label={label}>
        {label}
      </Text>
    </div>
  );
};

export default BlockExpertise;
