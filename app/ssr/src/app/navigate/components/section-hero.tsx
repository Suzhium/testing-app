import type { FC } from "react";

import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";

import NavigateSectionHeroPrice from "./section-hero-price";

type NavigateSectionHeroProps = {
  alt: string;
};

const title = "Care Navigator 1:1 Support for Answers & Personalised Support";

const NavigateSectionHero: FC<NavigateSectionHeroProps> = ({ alt }) => {
  return (
    <section className="w-full max-w-7xl mx-auto p-0 desktop:px-19 desktop:py-20">
      <div className="grid grid-cols-1 desktop:grid-cols-2 gap-6">
        <div className="col-span-1 px-4">
          <div className="space-y-6">
            {/* Title */}
            <div className="space-y-4">
              <h1 className="hidden">{title}</h1>
              <Text variant="h3">{title}</Text>
              <Text variant="body">
                Get expert support to help you confidently plan your next steps — from understanding treatment options, pricing, and regulations to
                finding the right doctor or clinic.
                <br />
                <br />
                Our Care Navigators are here to guide you through every stage of your journey — all in one call.{" "}
                <span className="font-bold">Feel supported, informed, and in control.</span>
              </Text>
            </div>

            <NavigateSectionHeroPrice />

            <div className="pb-12 desktop:pb-0">
              <Button asChild variant="default" className="w-full desktop:w-auto font-semibold">
                <a href="/care/video-call/schedule">
                  <>
                    <span className="hidden desktop:inline-block">Start Your Journey – Book a Call Today</span>
                    <span className="inline-block desktop:hidden">Book a Call Today</span>
                  </>
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="order-first desktop:order-last flex items-center justify-center">
          <img
            alt={alt}
            src={`${process.env.NEXT_PUBLIC_R2_BUCKET_URL}/homepage/image/ZOR-PUB_image_1.webp`}
            width={551}
            height={310}
            className="w-full h-auto desktop:rounded-xl"
          />
        </div>
      </div>
    </section>
  );
};

export default NavigateSectionHero;
