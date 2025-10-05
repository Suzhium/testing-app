import { Icon } from "@/components/icon";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { FC } from "react";

type CardModuleSeeAllProps = { targetPath: string };

const CardModuleSeeAll: FC<CardModuleSeeAllProps> = ({ targetPath }) => {
  return (
    <div className="space-y-4 pb-4">
      <Link href={targetPath}>
        <div className={cn("rounded-xl relative overflow-hidden bg-neutral-n200 w-auto aspect-video", "max-h-[88px]", "desktop:max-h-[148.5px]")}>
          <div className="absolute inset-x-0 bottom-0 p-5">
            <div className="flex flex-row items-center justify-between w-full">
              <Text variant="body" className="font-semibold">
                See all
              </Text>
              <Icon>chevron_right</Icon>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default CardModuleSeeAll;
