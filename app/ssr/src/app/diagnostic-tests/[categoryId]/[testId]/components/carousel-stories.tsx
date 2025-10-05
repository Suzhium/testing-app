"use client";

import CardStory from "@/app/diagnostic-tests/[categoryId]/[testId]/components/card-story";
import { TTestStory } from "@/types/diagnostic-tests";
import { type FC, Fragment } from "react";

export type CarouselStoriesProps = {
  stories: Array<TTestStory>;
};

const CarouselStories: FC<CarouselStoriesProps> = ({ stories }) => {
  return (
    <>
      {/* <Carousel opts={{ dragFree: true }}> */}
      {/* <CarouselContent className="items-stretch -ml-[16px] desktop:-ml-6"> */}

      <div className="flex flex-col desktop:flex-row items-stretch gap-6">
        {stories.map((story) => (
          <Fragment key={story.name}>
            {/* <CarouselItem key={story.name} className="flex-none pl-[16px] desktop:pl-6 min-w-0 w-[300px] desktop:w-1/3"> */}
            <CardStory className="flex-1" {...story} />
            {/* </CarouselItem> */}
          </Fragment>
        ))}
      </div>
      {/* </CarouselContent> */}
      {/* </Carousel> */}
    </>
  );
};

export default CarouselStories;
