"use client";

import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import AutoScroll from "embla-carousel-auto-scroll";
import type { FC } from "react";

type SlickLogoProps = {};

const images: Array<{ title: string; src: string; height: number }> = [
  { title: "Today Online", src: "/images/logo-media-mtoday.png", height: 40 },
  { title: "Her World", src: "/images/logo-media-herworld.png", height: 40 },
  { title: "Women's Weekly", src: "/images/logo-media-womens-weekly.png", height: 40 },
  { title: "Prestige", src: "/images/logo-media-prestige.png", height: 32 },
  { title: "Tatler", src: "/images/logo-media-tatler.png", height: 60 },
  { title: "South China Morning Post", src: "/images/logo-media-scmp.png", height: 23 },
  { title: "Money FM", src: "/images/logo-media-moneyfm.svg", height: 60 },
  { title: "Vulcan Post", src: "/images/logo-media-vulcan-post.png", height: 40 },
  { title: "Channel NewsAsia", src: "/images/logo-media-channel-news-asia.png", height: 40 },
];

const CarouselFeaturedIn: FC<SlickLogoProps> = () => {
  return (
    <Carousel plugins={[AutoScroll({ playOnInit: true, speed: 0.2 })]} opts={{ loop: true }}>
      <CarouselContent className="items-center -ml-[60px]">
        {/* Images are duplicated to create a seamless loop. Else, it will not loop. */}
        {[...images, ...images].map((image, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: List will not change, and using src as key is not possible since it is duplicated.
          <CarouselItem key={index} className="flex-none pl-[60px] min-w-0">
            <div>
              <img
                src={image.src}
                alt={image.title}
                className="aspect-auto"
                style={{
                  height: image.height,
                  width: "auto",
                }}
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};

export default CarouselFeaturedIn;
