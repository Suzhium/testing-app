import CarouselFeaturedIn from "@/components/learn/carousel-featured-in";
import { Text } from "@/components/ui/text";
import type { FC } from "react";

type SectionFeaturedInProps = {};

const SectionFeaturedIn: FC<SectionFeaturedInProps> = () => {
  return (
    <section className="w-full mx-auto px-4 py-8 desktop:px-0 bg-background-bgn50 overflow-hidden">
      <div className="w-full mx-auto flex flex-col items-center justify-center gap-5">
        <Text variant="body" className="text-neutral-n700 font-semibold">
          Featured In Leading Media Outlets
        </Text>

        <div className="slider-container min-w-0 min-h-0 p-0">
          <CarouselFeaturedIn />
        </div>
      </div>
    </section>
  );
};

export default SectionFeaturedIn;
