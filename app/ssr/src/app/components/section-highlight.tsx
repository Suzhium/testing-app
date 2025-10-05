import Container from "@/components/container";
import { Text } from "@/components/ui/text";
import type { FC } from "react";
import CarouselCourses from "./carousel-courses";

type SectionHighlightProps = {};

const SectionHighlight: FC<SectionHighlightProps> = () => {
  return (
    <section className="bg-primary-p50">
      <Container>
        <div className="px-4 py-15 desktop:px-19 desktop:py-25">
          <div className="flex flex-col items-center gap-6">
            <div className="flex flex-col items-start desktop:items-center justify-center gap-4">
              <div className="space-y-2">
                <Text as="h2" variant="h3" className="text-left desktop:text-center">
                  Tired of endless Googling and conflicting advice?
                </Text>
                <Text as="h2" variant="h3" className="text-left desktop:text-center text-primary-p500">
                  You're not alone.
                </Text>
              </div>
              <Text>
                With Zora Health's expert-led education, personalised 1:1 guidance, and diagnostic insights, you can stop guessing and feel supported
                throughout your journey
              </Text>
            </div>

            <CarouselCourses />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SectionHighlight;
