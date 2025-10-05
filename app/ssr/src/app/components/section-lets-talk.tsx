import { AdaptiveContent } from "@/components/adaptive-content";
import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import Link from "next/link";
import type { FC } from "react";

type SectionLetsTalkProps = {};

const SectionLetsTalk: FC<SectionLetsTalkProps> = () => {
  return (
    <section className="bg-secondary-s800">
      <Container>
        <div className="px-4 py-15 desktop:px-19 desktop:py-25">
          <div className="flex flex-col items-center justify-center gap-6">
            <div className="flex flex-col items-center justify-center gap-4 desktop:gap-3">
              <AdaptiveContent
                desktop={
                  <Text variant="h3" className="w-9/12 text-center mx-auto text-neutral-n0">
                    Understanding Your Health Can Feel Like a Complex Maze. We've Got the Map for You.
                  </Text>
                }
                mobile={
                  <Text variant="h4" className="text-left text-neutral-n0">
                    Understanding Your Health Can Feel Like a Complex Maze. We've Got the Map for You.
                  </Text>
                }
              />

              <Text className="text-left desktop:w-1/2 desktop:text-center text-neutral-n0">
                Your health doesn't have to be overwhelming. With Zora Health, you’ll get clear answers and the clarity to move forward confidently.
              </Text>
            </div>

            <Button asChild variant="b2b_secondary" size="default" className="w-full desktop:w-auto">
              <Link href="/navigate">Not Sure Where to Start? Let's Talk</Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SectionLetsTalk;
