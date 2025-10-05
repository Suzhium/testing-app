"use client";
import Container from "@/components/container";
import { Badge } from "@/components/ui/badge";
import { CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { Carousel, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import ClassNames from "embla-carousel-class-names";
import { type FC } from "react";

type SectionTestimonialsProps = {};

const items: Array<{
  group: "Learn" | "Navigate" | "Shop";
  message: string;
  avatarUrl: string;
  name: string;
}> = [
  {
    group: "Learn",
    name: "Aristha, 51",
    message:
      "Menopausal hot flashes were affecting my work and self-esteem, but Zora's 1:1 calls helped me manage my symptoms to boost my confidence and productivity.",
    avatarUrl: "/images/avatar-aristha.png",
  },
  {
    group: "Navigate",
    name: "Siew Ting & Daniel, 34 & 42 ",
    message:
      "Trying to conceive with a heavy workload took a toll on me and my husband. But thanks to Zora's learning modules, we got pregnant faster than expected.",
    avatarUrl: "/images/avatar-siew-daniel.png",
  },
  {
    group: "Shop",
    name: "Lindsay, 28",
    message:
      "Dealing with hormonal health issues was challenging. The health benefits offered through Zora gave me quick access to endocrinologists and the treatment plan helped me feel more energetic at work.",
    avatarUrl: "/images/avatar-lindsay.png",
  },
];

const Content = () => {
  return (
    <CarouselContent className="items-stretch ml-0 mr-4 desktop:mx-19">
      {items.map((item, itemIndex) => (
        <CarouselItem
          key={item.group}
          className={cn("flex-none min-w-0 basis-11/12 desktop:basis-2/3 pb-4", itemIndex > 0 ? "pl-5 desktop:pl-10 " : "desktop:pl-0")}
        >
          <div className="flex flex-col items-start justify-between gap-6 bg-neutral-n0 p-6 rounded-xl shadow h-full">
            <div className="flex flex-col items-start gap-2">
              <Badge size="lg" className="px-3 py-1 desktop:px-6 desktop:py-1">
                {item.group}
              </Badge>

              <Text variant="h6" className="font-medium leading-[140%] tracking-[-0.1px] desktop:leading-[140%] desktop:tracking-[-0.15px]">
                "{item.message}"
              </Text>
            </div>

            <div className="flex flex-row items-center gap-4">
              <div
                className="size-18 bg-primary-p50 rounded-full"
                style={{
                  backgroundImage: `url(${item.avatarUrl})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <Text variant="subheading">{item.name}</Text>
            </div>
          </div>
        </CarouselItem>
      ))}
    </CarouselContent>
  );
};

const SectionTestimonials: FC<SectionTestimonialsProps> = () => {
  return (
    <section className="bg-primary-p50 carousel">
      <Container>
        <div className="px-0 py-25">
          <Carousel opts={{ align: "center", dragFree: true }} plugins={[ClassNames()]}>
            <div className="flex flex-col items-stretch justify-center gap-10">
              <div className="px-4 desktop:px-19">
                <div className="flex flex-row items-center justify-between gap-10 w-full">
                  <Text as="h2" variant="h3">
                    Care You Can Always Count On
                  </Text>
                  <div className="invisible desktop:visible flex flex-row gap-3">
                    <CarouselPrevious customPosition size="icon_default" />
                    <CarouselNext customPosition size="icon_default" />
                  </div>
                </div>
              </div>

              <div className="w-full">
                <Content />
              </div>
            </div>
          </Carousel>
        </div>
      </Container>
    </section>
  );
};

export default SectionTestimonials;
