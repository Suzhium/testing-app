"use client";

import { THighlightItem } from "@/app/(home-highlight)/constants";
import Container from "@/components/container";
import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { useRouter } from "next/navigation";
import type { FC } from "react";

type SectionHeroProps = {
  highlight: THighlightItem;
};

const SectionHero: FC<SectionHeroProps> = ({ highlight }) => {
  const router = useRouter();

  return (
    <section>
      <Container className="relative px-4 pt-6 pb-17.5 desktop:px-43 desktop:py-17 space-y-4">
        <div className="absolute top-17.5 left-19">
          <Button
            className="hidden desktop:flex"
            variant="icon"
            size="icon_default"
            onClick={() => {
              if (window.history.length > 1) {
                router.back(); // Navigate back to the previous page
              } else {
                router.push("/"); // Redirect to the fallback route (e.g., accounts) if no history is available
              }
            }}
          >
            <Icon size="xl">arrow_left_alt</Icon>
          </Button>
        </div>
        <Text variant="h2" className="desktop:text-center">
          {highlight.title}
        </Text>
        <Text variant="subheading" className="desktop:text-center">
          {highlight.subtitle}
        </Text>
        <div className="space-y-4 desktop:text-center">{highlight.description}</div>
      </Container>
    </section>
  );
};

export default SectionHero;
