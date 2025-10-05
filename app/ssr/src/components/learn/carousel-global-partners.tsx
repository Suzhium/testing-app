"use client";

import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import AutoScroll from "embla-carousel-auto-scroll";
import type { FC } from "react";

type SlickLogoProps = {};

const images: Array<{ title: string; src: string; height: number }> = [
  { title: "Genea", src: "/images/logo-partner-genea.png", height: 40 },
  { title: "Sunway", src: "/images/logo-partner-sunway.png", height: 40 },
  { title: "Raffles", src: "/images/logo-partner-raffles.png", height: 40 },
  { title: "Thomson", src: "/images/logo-partner-thomson.png", height: 40 },
  { title: "Orchid", src: "/images/logo-partner-orchid.png", height: 40 },
  { title: "Monash", src: "/images/logo-partner-monash.png", height: 40 },
  { title: "Alpha", src: "/images/logo-partner-alpha.png", height: 40 },
];

const CarouselGlobalPartners: FC<SlickLogoProps> = () => {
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

export default CarouselGlobalPartners;
