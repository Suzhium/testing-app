import { Text } from "@/components/ui/text";
import type { FC } from "react";
import CarouselGlobalPartners from "./carousel-global-partners";

type SectionGlobalPartnersProps = {};

const SectionGlobalPartners: FC<SectionGlobalPartnersProps> = () => {
  return (
    <section className="w-full mx-auto px-4 py-8 desktop:px-0 bg-background-bgn50 overflow-hidden">
      <div className="w-full mx-auto flex flex-col items-center justify-center gap-5">
        <Text variant="body" className="text-neutral-n700 font-semibold">
          Our Global Partners
        </Text>

        <div className="slider-container min-w-0 min-h-0 p-0">
          <CarouselGlobalPartners />
        </div>
      </div>
    </section>
  );
};

export default SectionGlobalPartners;
