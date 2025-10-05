import CardTest from "@/app/diagnostic-tests/[categoryId]/components/card-test";
import Container from "@/components/container";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { Text } from "@/components/ui/text";
import { useBloodTest } from "@/hooks/use-blood-test";
import { cn } from "@/lib/utils";
import { type FC } from "react";

type SectionOtherTestProps = {};

const SectionOtherTest: FC<SectionOtherTestProps> = () => {
  const { categoryId, category, otherTests } = useBloodTest();

  if (!categoryId || !category) return null;

  if (!otherTests || otherTests?.length === 0) return null;

  return (
    <section className="bg-neutral-n0">
      <Container className="flex flex-col items-stretch desktop:items-center gap-6 py-20">
        <div className="px-4 desktop:px-19">
          <Text variant="h4" className="desktop:text-center">
            Looking for Other {category.label} Testing Options?
          </Text>
        </div>

        <div className="mt-6 desktop:mt-10">
          <Carousel opts={{ align: "center", dragFree: true }}>
            <CarouselContent className={cn("items-stretch", otherTests.length > 1 && "-ml-4 desktop:-ml-6")}>
              {otherTests?.map((test, index) => (
                <CarouselItem
                  // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                  key={index}
                  className={cn(
                    "flex-none min-w-0",
                    otherTests.length > 1 && "pl-4 desktop:pl-6",
                    otherTests.length === 1 && "w-full",
                    otherTests.length === 2 && "w-4/5 tablet:w-1/2 desktop:w-1/2",
                    otherTests.length >= 3 && "w-4/5 tablet:w-1/2 desktop:w-1/3",
                  )}
                >
                  <CardTest category={categoryId} test={test} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </Container>
    </section>
  );
};

export default SectionOtherTest;
