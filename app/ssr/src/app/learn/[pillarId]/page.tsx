"use client";

import { useApiGetModuleListInfinite } from "@/api/learn/modules";
import { AdaptiveContent } from "@/components/adaptive-content";
import HeaderMobile from "@/components/header-mobile";
import { Icon } from "@/components/icon";
import NavbarDesktop from "@/components/navbar-desktop";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Text } from "@/components/ui/text";
import Wrapper from "@/components/wrapper";
import { usePillar } from "@/hooks/use-pillar";
import { cn } from "@/lib/utils";
import { useParams, useRouter } from "next/navigation";
import { FC, Fragment, useMemo } from "react";
import { InView } from "react-intersection-observer";
import CardModule from "../components/card-module";
import CardModuleLoading from "../components/card-module-loading";
import { displayModulesWithIsFreeOnly } from "../components/carousel-modules";

type PillarDetailProps = {};

const PillarDetail: FC<PillarDetailProps> = () => {
  const params = useParams();
  const { pillarId } = params;
  const router = useRouter();
  const { pillars } = usePillar();

  const { data, fetchNextPage, isFetchingNextPage, isFetching } = useApiGetModuleListInfinite({
    status: "PUBLISHED",
    pillarIds: pillars ? [pillars.find((pillar) => pillar.slug === pillarId)?.id || ""] : [],
    isFree: displayModulesWithIsFreeOnly,
    opts: { enabled: !!pillars },
  });

  if (!pillars) return null;

  const pillar = pillars.find((pillar) => pillar.slug === pillarId);
  if (!pillar) return null;

  const flatData = useMemo(() => data?.pages?.flatMap((page) => page.data) ?? [], [data]);
  const totalRows = data?.pages?.[0].total ?? 0;
  const totalFetchedRows = flatData?.length ?? 0;
  const allFetched = totalFetchedRows >= totalRows;

  return (
    <Wrapper>
      <NavbarDesktop />

      <HeaderMobile title={pillar.name} />

      <div className="relative max-w-7xl mx-auto py-0 desktop:py-8 desktop:px-[76px] space-y-2">
        <Button variant="icon" size="icon_default" className="hidden desktop:flex" onClick={() => router.back()}>
          <Icon size="xl">arrow_left_alt</Icon>
        </Button>

        <section className="space-y-5 px-4 py-3 desktop:px-0 desktop:py-0">
          <Text variant="h4" className="hidden desktop:block">
            {pillar.name}
          </Text>

          {isFetching ? (
            <Skeleton className="w-40 h-4" />
          ) : (
            <AdaptiveContent
              desktop={
                <Text variant="body" className="text-neutral-n700">
                  {totalRows} {totalRows > 1 ? "modules" : "module"} found
                </Text>
              }
              mobile={
                <Text variant="body2" className="text-neutral-n700">
                  {totalRows} {totalRows > 1 ? "modules" : "module"} found
                </Text>
              }
            />
          )}

          <div className="grid grid-cols-2 tablet:grid-cols-3 desktop:grid-cols-4 gap-5 tablet:gap-6">
            {flatData?.map((module) => (
              <Fragment key={module.id}>
                <CardModule module={module} />
              </Fragment>
            ))}
          </div>

          {isFetchingNextPage && (
            <div className="grid grid-cols-2 tablet:grid-cols-3 desktop:grid-cols-4 gap-5 tablet:gap-6">
              {Array.from({ length: 4 }).map((_, idx) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: Just for loading state
                <Fragment key={idx}>
                  <CardModuleLoading />
                </Fragment>
              ))}
            </div>
          )}

          <InView
            as="div"
            threshold={0.5}
            onChange={(inView) => {
              if (inView && !allFetched) fetchNextPage();
            }}
          >
            <Button
              onClick={() => fetchNextPage()}
              className={cn("w-full space-x-2", allFetched && "hidden")}
              variant="secondary_grey"
              size="default"
            >
              {isFetchingNextPage ? (
                <Icon size="md" className="animate-spin">
                  progress_activity
                </Icon>
              ) : (
                <Icon size="md" className="">
                  arrow_downward
                </Icon>
              )}
              Load more
            </Button>
          </InView>
        </section>
      </div>
    </Wrapper>
  );
};

export default PillarDetail;
