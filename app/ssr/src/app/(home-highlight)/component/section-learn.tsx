"use client";

import { THighlightItem } from "@/app/(home-highlight)/constants";
import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import Link from "next/link";
import type { FC } from "react";

type SectionLearnProps = {
  highlight: THighlightItem;
};

const ImageBlock = ({ highlight, className }: { highlight: THighlightItem; className?: string }) => (
  <div className={cn("col-span-1 desktop:col-span-7", className)}>
    <img src={highlight.learn.imagePath} alt={highlight.learn.title} className="w-full desktop:w-auto desktop:min-h-[369px] max-w-full" />
  </div>
);

const SectionLearn: FC<SectionLearnProps> = ({ highlight }) => {
  return (
    <section className="bg-secondary-s100">
      <Container className="px-4 py-20 desktop:px-19 desktop:py-25 grid grid-cols-1 desktop:grid-cols-12 gap-10 desktop:gap-20">
        <ImageBlock highlight={highlight} className="desktop:hidden" />

        <div className="col-span-1 desktop:col-span-5 flex flex-col items-start gap-6">
          <div className="flex flex-col gap-4">
            <Text as="h2" variant="h3">
              {highlight.learn.title}
            </Text>
            <Text variant="subheading" className="text-secondary-s800">
              {highlight.learn.subtitle}
            </Text>
          </div>

          <div className="flex flex-col gap-6">{highlight.learn.description}</div>

          <Button asChild variant="b2b_default" className="min-w-40">
            <Link href={highlight.learn.buttonLink}>{highlight.learn.buttonText}</Link>
          </Button>
        </div>

        <ImageBlock highlight={highlight} className="hidden desktop:block" />
      </Container>
    </section>
  );
};

export default SectionLearn;
