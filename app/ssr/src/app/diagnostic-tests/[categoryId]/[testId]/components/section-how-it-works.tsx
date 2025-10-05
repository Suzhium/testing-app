import { HOW_IT_WORKS_CONTENT } from "@/app/diagnostic-tests/[categoryId]/constants";
import Container from "@/components/container";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { Text } from "@/components/ui/text";
import { useBloodTest } from "@/hooks/use-blood-test";
import { cn } from "@/lib/utils";
import type { FC } from "react";

type SectionHowItWorksProps = {};

const SectionHowItWorks: FC<SectionHowItWorksProps> = () => {
  const { test } = useBloodTest();
  if (!test) return null;

  return (
    <Carousel opts={{ align: "start", dragFree: true }}>
      <section className="bg-neutral-n0">
        <Container className="flex flex-col items-start desktop:items-center gap-10 py-25">
          <div className="px-4 desktop:px-19">
            <Text variant="h4">How the {test.name} Works</Text>
          </div>

          <CarouselContent className="items-stretch m-0 desktop:mx-19 p-0 pl-4 desktop:pl-6">
            {HOW_IT_WORKS_CONTENT.map((item, index) => (
              <CarouselItem
                // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                key={index}
                className={cn("flex-none m-0 p-0 pr-4 desktop:pr-6 min-w-0 basis-2/3 tablet:basis-2/5 desktop:basis-1/4")}
              >
                <Card className={cn("bg-neutral-n0 border-none shadow-none p-0")}>
                  <CardContent className="p-0 space-y-4">
                    <img src={item.imagePath} alt={item.title} className="w-full h-auto" />

                    <div className="space-y-2">
                      <Text variant="subheading">{item.title}</Text>
                      <Text variant="body">{item.description}</Text>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Container>
      </section>
    </Carousel>
  );
};

export default SectionHowItWorks;
