"use client";

import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import type { FC } from "react";
import CardStory from "./card-story";

export type CarouselStoriesProps = {
  stories: { content: string; sender: string; imagePath: string }[];
};

const CarouselStories: FC<CarouselStoriesProps> = ({ stories }) => {
  return (
    <Carousel opts={{ dragFree: true }}>
      <CarouselContent className="items-stretch -ml-[16px] desktop:-ml-6">
        {stories.map((story) => (
          <CarouselItem key={story.sender} className="flex-none pl-[16px] desktop:pl-6 min-w-0 w-[300px] desktop:w-1/3">
            <CardStory content={story.content} sender={story.sender} imagePath={story.imagePath} />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};

export default CarouselStories;
