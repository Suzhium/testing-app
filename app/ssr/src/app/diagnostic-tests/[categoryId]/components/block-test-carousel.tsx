import CardTest from "@/app/diagnostic-tests/[categoryId]/components/card-test";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { useBloodTest } from "@/hooks/use-blood-test";
import { cn } from "@/lib/utils";
import { type FC, Fragment } from "react";

type BlockTestCarouselProps = {};

const BlockTestCarousel: FC<BlockTestCarouselProps> = () => {
  const { category, categoryId } = useBloodTest();

  if (!category || !categoryId) return null;

  return (
    <Carousel opts={{ align: "center", dragFree: true }}>
      <CarouselContent className={cn("items-stretch", category.tests.length > 1 && "-ml-4 desktop:-ml-6")}>
        {category.tests?.map((test, index) => (
          <Fragment key={`detail-${test.id}`}>
            {/* This behave weirdly, but it is needed to make the appear on the center of the screen */}
            {category.tests.length === 2 && index === 0 && <CarouselItem className="flex-none w-0 desktop:w-[calc(100%/3/2)]" />}

            {/* Carousel Item */}
            <CarouselItem
              className={cn(
                "flex-none min-w-0",
                category.tests.length > 1 && "pl-4 desktop:pl-6",
                category.tests.length === 1 && "w-full",
                category.tests.length === 2 && "w-4/5 tablet:w-1/2 desktop:w-1/3",
                category.tests.length >= 3 && "w-4/5 tablet:w-1/2 desktop:w-1/3",
              )}
            >
              <CardTest category={categoryId} test={test} />
            </CarouselItem>
          </Fragment>
        ))}
      </CarouselContent>
    </Carousel>
  );
};

export default BlockTestCarousel;
