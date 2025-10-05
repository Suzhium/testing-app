import { Icon, IconProps } from "@/components/icon";
import { Skeleton } from "@/components/ui/skeleton";
import { Text, TextProps } from "@/components/ui/text";
import type { FC, ReactNode } from "react";

type BlockExpertiseProps = {
  isLoading?: boolean;
  icon: string;
  iconVariant?: IconProps["variant"];
  label: string | ReactNode;
  labelVariant?: TextProps["variant"];
};

const BlockExpertise: FC<BlockExpertiseProps> = ({ isLoading = false, icon, iconVariant = "filled", label, labelVariant = "body2" }) => {
  return (
    <div className="flex-1 flex flex-row items-start gap-1 md:gap-1.5">
      <div className="flex-none leading-[0]">
        {!isLoading ? (
          <Icon variant={iconVariant} size="sm" className="text-neutral-n700">
            {icon}
          </Icon>
        ) : (
          <Skeleton className="rounded-xl size-5" />
        )}
      </div>
      {typeof label === "string" && (
        <Text as="span" variant={labelVariant} className="flex-1 break-all line-clamp-1" title={label} aria-label={label}>
          {label}
        </Text>
      )}

      {typeof label !== "string" && label}
    </div>
  );
};

export default BlockExpertise;
