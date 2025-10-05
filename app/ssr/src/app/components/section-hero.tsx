import Container from "@/components/container";
import Image from "@/components/image";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import Link from "next/link";
import type { FC } from "react";

type SectionHeroProps = {};
const imagePath = "/homepage/image/ZOR-PUB_il-navigate-main.webp";

const SectionHero: FC<SectionHeroProps> = () => {
  return (
    <section className="bg-neutral-n0">
      <Container>
        <div className="flex flex-col-reverse desktop:grid desktop:grid-cols-2">
          <div className="px-4 pt-5 pb-15 desktop:pr-8 desktop:pl-[76px] desktop:py-20">
            <div className="flex flex-col items-start gap-5 desktop:gap-6">
              <div className="flex flex-col items-start gap-4">
                <Text as="h1" variant="h2">
                  Navigate Egg Freezing, IVF, and Menopause with Confidence
                </Text>
                <Text variant="subtitle" className="text-pretty">
                  Whether you're exploring egg freezing, starting IVF, navigating menopause, or simply trying to understand your health, Zora Health
                  gives you the knowledge, support, and personalised care you deserve.
                </Text>
                <Text variant="body" className="text-pretty font-semibold">
                  Save time. Reduce stress. Make confident, informed decisions with clarity — so you can focus on what matters most: YOU.
                </Text>
              </div>

              <Button asChild variant="default" size="default" className="w-full desktop:w-auto desktop:min-w-66">
                <Link href="/navigate">Get Clarity Today</Link>
              </Button>
            </div>
          </div>

          <Image
            src={`${process.env.NEXT_PUBLIC_R2_BUCKET_URL}${imagePath}`}
            alt="Happy couple embracing at home, symbolising confidence and support through personalised fertility, menopause, and family health care with Zora Health."
            className="min-h-[250px] desktop:min-h-[600px] max-w-full max-h-full rounded-none aspect-video"
            imageClassName="bg-left"
          />
        </div>
      </Container>
    </section>
  );
};

export default SectionHero;
