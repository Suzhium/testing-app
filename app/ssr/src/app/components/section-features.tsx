import Container from "@/components/container";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { Text } from "@/components/ui/text";
import type { FC } from "react";
import CardFeature, { CardFeatureProps } from "./card-feature";

type SectionFeaturesProps = {};

const features: Array<CardFeatureProps> = [
  {
    title: "Expert-verified Courses to Understand Your Health",
    ctaLabel: "Start Learning Now",
    ctaPath: "/learn",
    imagePath: "/homepage/image/ZOR-PUB_il-learn.webp",
    className: "bg-linear-to-b from-[#F7F8FA] to-[#FFE7E1]",
  },
  {
    title: "1-to-1 Expert Guidance & Personalised Care",
    ctaLabel: "Book a Call Today",
    ctaPath: "/navigate",
    imagePath: "/homepage/image/ZOR-PUB_il-consult.webp",
    className: "bg-linear-to-b from-[#FFFFFF00] to-[#EFEAF8]",
  },
  {
    title: "Curated, Trusted Products & Services",
    ctaLabel: "Shop Now",
    ctaPath: "/shop",
    imagePath: "/homepage/image/ZOR-PUB_il-shop.webp",
    className: "bg-linear-to-b from-[#F7F8FA] to-[#D3E2FF]",
  },
];

const SectionFeatures: FC<SectionFeaturesProps> = () => {
  return (
    <section className="bg-neutral-n0">
      <Container>
        <div className="px-4 py-15 desktop:px-19 desktop:py-25">
          <div className="flex flex-col items-center justify-center gap-6 desktop:gap-10">
            <Text as="h2" variant="h3" className="text-left desktop:text-center">
              Everything You Need, All In One Platform
            </Text>

            <div className="w-full">
              <Carousel opts={{ align: "center", dragFree: true }}>
                <CarouselContent className="items-stretch -ml-4 desktop:-ml-6">
                  {features.map((feature) => (
                    <CarouselItem key={feature.title} className="flex-none pl-4 desktop:pl-6 min-w-0 basis-11/12 desktop:basis-1/3">
                      <CardFeature {...feature} />
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SectionFeatures;
