import Container from "@/components/container";
import Image from "@/components/image";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import type { FC } from "react";

type SectionHeroProps = {
  title: string;
  description: string;
  imageUrl?: string;
  imageAltText?: string;
};

const SectionHero: FC<SectionHeroProps> = ({ title, description, imageUrl = "", imageAltText = "" }) => {
  return (
    <section className="bg-background-bgp100 px-4 py-10 desktop:px-19 desktop:py-10">
      <Container className="desktop:px-19">
        <div className="flex flex-col tablet:flex-row-reverse items-center justify-between gap-6">
          {/*  */}
          <div className={cn("flex-1", "min-w-full max-w-[343px]", "tablet:min-w-1/2 w-1/2", "desktop:min-w-1/2 w-[646px]")}>
            <Image
              showNoImageIfEmpty
              src={imageUrl || ""}
              alt={imageAltText}
              className="rounded-lg select-none w-full"
              imageClassName="bg-neutral-n100 rounded-lg"
            />
          </div>
          {/*  */}
          <div className="flex-1 space-y-5">
            <div className="space-y-3">
              <Text variant="h3" as="h1">
                {title}
              </Text>
              {description && <Text>{description}</Text>}
            </div>

            <div className="flex flex-col items-start gap-4">
              <Text variant="body" className="font-semibold">
                Not sure where to start?
              </Text>
              <Button asChild variant="default" className="w-full tablet:w-auto">
                <a href="/care/video-call/schedule">Book a Care Navigator Call</a>
              </Button>
            </div>
          </div>
          {/*  */}
        </div>
      </Container>
    </section>
  );
};

export default SectionHero;
