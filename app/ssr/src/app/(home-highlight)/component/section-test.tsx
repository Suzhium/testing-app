"use client";

import { THighlightItem, THighlightSlug } from "@/app/(home-highlight)/constants";
import BlockTestCarousel from "@/app/diagnostic-tests/[categoryId]/components/block-test-carousel";
import Container from "@/components/container";
import { Text } from "@/components/ui/text";
import { BloodTestProvider, useBloodTest } from "@/hooks/use-blood-test";
import { type FC, useEffect } from "react";

type SectionTestProps = {
  slug?: THighlightSlug;
  highlight: THighlightItem;
};

const Content: FC<SectionTestProps> = ({ highlight, slug }) => {
  const { setCategoryById } = useBloodTest();

  useEffect(() => {
    if (slug === "egg-freezing" || slug === "ivf") {
      setCategoryById("fertility");
    } else if (slug === "menopause") {
      setCategoryById("menopause");
    }
  }, [slug]);

  return (
    <section className="bg-neutral-n0">
      <Container className="px-4 py-20 desktop:px-19 desktop:py-25 space-y-10 desktop:space-y-15">
        <div className="flex flex-col items-center gap-4 max-w-3xl mx-auto">
          <Text variant="h3" className="desktop:text-center">
            {highlight.test.title}
          </Text>
          <Text variant="subheading" className="desktop:text-center text-secondary-s800">
            {highlight.test.subtitle}
          </Text>
          <div className="flex flex-col gap-6 desktop:text-center">{highlight.test.description}</div>
        </div>

        <BlockTestCarousel />
      </Container>
    </section>
  );
};

const SectionTest: FC<SectionTestProps> = (props) => {
  return (
    <BloodTestProvider>
      <Content {...props} />
    </BloodTestProvider>
  );
};

export default SectionTest;
