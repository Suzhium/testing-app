"use client";

import BlockAvailability from "@/app/diagnostic-tests/[categoryId]/components/block-availability";
import BlockTestCarousel from "@/app/diagnostic-tests/[categoryId]/components/block-test-carousel";
import { TESTS } from "@/app/diagnostic-tests/[categoryId]/constants";
import Container from "@/components/container";
import { Text } from "@/components/ui/text";
import { useBloodTest } from "@/hooks/use-blood-test";
import { cn } from "@/lib/utils";
import { TTestCategory } from "@/types/diagnostic-tests";
import { useRouter } from "next/navigation";
import { type FC } from "react";

type SectionAvailableTestsProps = {};

const SectionAvailableTests: FC<SectionAvailableTestsProps> = () => {
  const router = useRouter();

  const { category, categoryId } = useBloodTest();

  if (!category || !categoryId) return null;

  return (
    <section data-name="section-available-tests">
      <Container className="space-y-5 desktop:px-19 desktop:pt-15 pb-20 desktop:space-y-8">
        <div className="flex flex-col items-start gap-5 px-4 pt-4 desktop:items-center desktop:gap-4 desktop:p-0">
          <BlockAvailability />

          <div className="space-y-4 desktop:space-y-3">
            <Text as="h1" variant="h4" className="desktop:text-center">
              {category.title}
            </Text>
            <Text variant="body" className="font-medium desktop:text-center">
              {category.subtitle}
            </Text>
            <Text variant="body" className="desktop:text-center text-pretty">
              {category.description}
            </Text>
          </div>
        </div>

        <div className="flex flex-col items-stretch gap-10">
          <div className="grid w-full grid-cols-2 mx-auto">
            {Object.keys(TESTS).map((tabKey) => {
              const tab = TESTS[tabKey as TTestCategory];
              return (
                <div key={tabKey} onClick={() => router.push(`/diagnostic-tests/${tabKey}`)} className="flex flex-col h-full">
                  <div
                    className={cn(
                      "text-center py-3 cursor-pointer flex-1 inline-flex items-center justify-center",
                      tabKey === categoryId && "border-b-2 border-primary-p500 text-neutral-n800",
                      tabKey !== categoryId && "border-b-1 border-neutral-n400 text-neutral-n700",
                    )}
                  >
                    <Text as="span" variant="subheading" className="hidden desktop:inline-block">
                      {tab.label}
                    </Text>
                    <Text as="span" variant="body" className="inline-block font-semibold desktop:hidden">
                      {tab.label}
                    </Text>
                  </div>
                </div>
              );
            })}
          </div>

          <BlockTestCarousel />
        </div>
      </Container>
    </section>
  );
};

export default SectionAvailableTests;
