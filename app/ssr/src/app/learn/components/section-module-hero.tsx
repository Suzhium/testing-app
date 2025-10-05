"use client";
import { forwardRef } from "react";
import { InView } from "react-intersection-observer";

import { Icon } from "@/components/icon";
import Image from "@/components/image";
import BlockStats from "@/components/learn/block-stats";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";
import { useModuleDetail } from "@/hooks/use-module-detail";

import Link from "next/link";
import ButtonModuleStart from "./button-module-start";

type SectionModuleHeroProps = {
  title: string;
  description: string;
  headerImageUrl: string;
  onTitleViewChange?: (inView: boolean) => void;
  onCtaViewChange?: (inView: boolean) => void;
};

const SectionModuleHero = forwardRef<HTMLDivElement, SectionModuleHeroProps>(
  ({ title, description, headerImageUrl, onTitleViewChange, onCtaViewChange }, ref) => {
    const { module } = useModuleDetail();
    if (!module) return null;

    const incompleteChapters = module.chapters?.filter((chapter) => chapter.status !== "COMPLETED").length ?? 0;

    return (
      <section>
        {/* Hero */}
        <Image src={headerImageUrl} className="min-h-[210px] desktop:min-h-[383px] rounded-none desktop:rounded-xl">
          <div className="absolute top-0 left-0 z-20 m-4 rounded-full desktop:hidden">
            <Button variant="icon" size="icon_lg">
              <Link href="/learn" className="!leading-[0]">
                <Icon size="2xl">arrow_left_alt</Icon>
              </Link>
            </Button>
          </div>
        </Image>

        <div className="px-4 pt-5 space-y-4 desktop:px-0 desktop:pt-8 desktop:space-y-5">
          {/* Title */}
          <div className="space-y-2 desktop:space-y-3">
            <InView as="div" onChange={onTitleViewChange}>
              <Text variant="h3" className="block desktop:hidden">
                {title}
              </Text>
              <Text variant="h4" className="hidden desktop:block">
                {title}
              </Text>
            </InView>

            {module.status && (
              <BlockStats
                alreadyStart={module.status === "IN_PROGRESS" || incompleteChapters > 0}
                className="flex-col items-start gap-2"
                color="gray"
                duration={incompleteChapters > 0 ? (module.time_remaining ?? 0) : (module.estimated_time ?? 0)}
                moduleLabelSingle="Chapter"
                moduleLabelPlural="Chapters"
                noOfModules={incompleteChapters > 0 ? incompleteChapters : (module.chapters?.length ?? 0)}
                textVariant="body2"
              />
            )}
          </div>

          <Separator />

          {/* Description */}
          <Text variant="body">{description}</Text>

          <InView as="div" onChange={onCtaViewChange} rootMargin="-64px 0px 0px 0px">
            <div className="mt-5 mb-8 desktop:mb-7" ref={ref}>
              <ButtonModuleStart />
            </div>
          </InView>
        </div>
      </section>
    );
  },
);

SectionModuleHero.displayName = "SectionModuleHero";
export default SectionModuleHero;
