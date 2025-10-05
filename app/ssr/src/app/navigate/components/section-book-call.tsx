import type { FC } from "react";

import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";

import Container from "@/components/container";
import NavigateSectionBookCallPrice from "./section-book-call-price";

type NavigateSectionBookCallProps = {};

const NavigateSectionBookCall: FC<NavigateSectionBookCallProps> = () => {
  return (
    <section className="bg-secondary-s800">
      <Container className="px-4 py-15 desktop:px-19 desktop:py-25">
        <div className="flex flex-col items-stretch gap-6 desktop:items-center">
          <div className="space-y-3 text-left desktop:text-center">
            <div className="max-w-[818px] mx-auto">
              <Text variant="h3" className="text-neutral-n0">
                Your Questions, Answered — Book a Call Today
              </Text>
            </div>
            <div className="mx-0 desktop:max-w-[585px] desktop:mx-auto">
              <Text variant="body" className="text-neutral-n0">
                No pressure, no commitment — just clear answers to help you take the next step with confidence. Book a call today!
              </Text>
            </div>
          </div>

          <NavigateSectionBookCallPrice className="text-neutral-n0" />

          <div>
            <Button asChild variant="b2b_secondary" className="w-full font-semibold desktop:w-auto">
              <a href="/care/video-call/schedule">
                <>
                  <span className="hidden desktop:inline-block">Start Your Journey – Book a Call Today</span>
                  <span className="inline-block desktop:hidden">Book a Call Today</span>
                </>
              </a>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default NavigateSectionBookCall;
