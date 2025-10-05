import { AdaptiveContent } from "@/components/adaptive-content";
import { Icon } from "@/components/icon";
import Image from "@/components/image";
import BadgeStatus from "@/components/learn/badge-status";
import { Text } from "@/components/ui/text";
import { formatDuration } from "@/lib/number";
import { cn } from "@/lib/utils";
import { TLearnModuleWithStatus } from "@/types/learn";
import Link from "next/link";
import type { FC } from "react";

type CardModuleProps = {
  module: TLearnModuleWithStatus;
  imageClassName?: string;
};

const path = "/learn/modules/";

const CardModule: FC<CardModuleProps> = ({ module, imageClassName }) => {
  return (
    <div className="space-y-4 pb-4">
      <div>
        <Link href={`${path}${module.slug}`}>
          <Image src={module?.thumbnail_img_url} className={cn("bg-neutral-n100 aspect-video w-full desktop:max-h-[148.5px]", imageClassName)}>
            {module.status && (
              <div className="absolute top-2 right-2 desktop:top-4 desktop:right-4 z-10">
                <BadgeStatus status={module.status} />
              </div>
            )}
          </Image>
        </Link>
      </div>

      <div className="flex flex-col gap-2 desktop:gap-1">
        <Link href={`${path}${module.slug}`}>
          <AdaptiveContent
            desktop={
              <Text variant="subheading" className="line-clamp-2">
                {module.title}
              </Text>
            }
            mobile={
              <Text variant="body2" className="line-clamp-2 font-semibold">
                {module.title}
              </Text>
            }
          />
        </Link>

        <Link href={`${path}${module.slug}`}>
          <div className="flex flex-row items-center gap-4">
            <div className="flex flex-row items-center gap-1">
              <Icon weight="light" size="sm" className="!text-neutral-n700">
                schedule
              </Icon>
              <Text variant="body2" className="!text-neutral-n700 font-medium">
                {module.status === "IN_PROGRESS"
                  ? `${formatDuration(module.module_time_remaining || 0)} left`
                  : formatDuration(module.module_time_estimation || 0)}
              </Text>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default CardModule;
