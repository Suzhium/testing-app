"use client";

import { useApiGetModuleList } from "@/api/learn/modules";
import CardModule from "@/app/learn/components/card-module";
import CardModuleSeeAll from "@/app/learn/components/card-module-see-all";
import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Text } from "@/components/ui/text";
import { TLearnPillar } from "@/types/learn";
import Link from "next/link";
import type { FC } from "react";
import CardModuleLoading from "./card-module-loading";

export type CarouselModulesProps = {
  pillar: TLearnPillar;
};

// export const moduleCarouselContentClassName = "items-stretch gap-4 desktop:gap-6 ml-0";
// export const moduleCarouselItemClassName = "flex-none pl-0 min-w-0 w-[157px] desktop:w-[264px]";
const moduleCarouselContentClassName = "items-stretch ml-0 mr-4 desktop:ml-13 desktop:mr-6";
const moduleCarouselItemClassName = "flex-none pl-4 w-[157px] desktop:pl-6 desktop:w-[264px]";
export const displayModulesWithIsFreeOnly = true;
const MINIMUM_DATA = 6;

const CarouselModules: FC<CarouselModulesProps> = ({ pillar }) => {
  const { data, isFetching, isFetched, isError } = useApiGetModuleList({
    status: "PUBLISHED",
    pillarIds: [pillar.id],
    isFree: displayModulesWithIsFreeOnly,
    pagination: { limit: MINIMUM_DATA, page: 1 },
  });

  if ((isFetched && data?.data.length === 0) || isError) {
    return null;
  }

  const seeAllPath = `/learn/${pillar.slug}`;
  const totalData = data?.total || 0;

  return (
    <Carousel opts={{ align: "start", dragFree: true }}>
      <div className="space-y-5">
        <div className="flex flex-row items-center justify-between  px-4 desktop:px-19">
          <div className="flex-1">
            <Text variant="h5">{pillar.name}</Text>
          </div>

          <div className="desktop:hidden flex-0 block">
            <Button asChild size="icon" variant="ghost">
              <Link href={seeAllPath}>
                <Icon size="xl">chevron_right</Icon>
              </Link>
            </Button>
          </div>

          <div className="hidden desktop:flex flex-row items-center space-x-1">
            {!isFetching && totalData > MINIMUM_DATA && (
              <Button asChild size="sm" variant="secondary" className="border-0 shadow-none font-semibold" disabled={isFetching}>
                <Link href={seeAllPath}>See All ({data?.total})</Link>
              </Button>
            )}

            {!isFetching && totalData > 4 && (
              <div className="flex flex-row items-center gap-3 *:rounded-full *:p-0 *:!size-9">
                <CarouselPrevious customPosition disabled={isFetching} />
                <CarouselNext customPosition disabled={isFetching} />
              </div>
            )}
          </div>
        </div>

        <div>
          <CarouselContent className={moduleCarouselContentClassName}>
            {isFetching &&
              Array.from({ length: MINIMUM_DATA }).map((_, idx) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: Just for loading state
                <CarouselItem key={idx} className={moduleCarouselItemClassName}>
                  <CardModuleLoading />
                </CarouselItem>
              ))}

            {!isFetching &&
              data?.data.map((module, moduleIndex) => (
                <CarouselItem key={`${module.id}-${moduleIndex}`} className={moduleCarouselItemClassName}>
                  <CardModule module={module} imageClassName="w-auto max-h-[88px]" />
                </CarouselItem>
              ))}

            {!isFetching && totalData > MINIMUM_DATA && (
              <CarouselItem className={moduleCarouselItemClassName}>
                <CardModuleSeeAll targetPath={seeAllPath} />
              </CarouselItem>
            )}
          </CarouselContent>
        </div>
      </div>
    </Carousel>
  );
};

export default CarouselModules;
