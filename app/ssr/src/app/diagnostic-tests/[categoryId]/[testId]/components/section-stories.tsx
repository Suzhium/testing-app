import CarouselStories from "@/app/diagnostic-tests/[categoryId]/[testId]/components/carousel-stories";
import Container from "@/components/container";
import { Text } from "@/components/ui/text";
import { useBloodTest } from "@/hooks/use-blood-test";
import { type FC } from "react";

type SectionAllYouNeedToKnowProps = {};

const SectionStories: FC<SectionAllYouNeedToKnowProps> = () => {
  const { test } = useBloodTest();
  if (!test) return null;

  if ((test?.stories?.length ?? 0) === 0) return null;

  return (
    <section className="bg-primary-p50">
      <Container className="flex flex-col items-start desktop:items-center gap-10 px-4 desktop:px-19 py-20">
        <Text variant="h4" className="desktop:text-center">
          How Our {test.name} Helped Others
        </Text>

        <div>
          <CarouselStories stories={test.stories || []} />
        </div>
      </Container>
    </section>
  );
};

export default SectionStories;
