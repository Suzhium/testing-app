import Container from "@/components/container";
import Image from "@/components/image";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import Link from "next/link";
import type { FC } from "react";

type SectionHeroProps = {
  onClick: () => void;
};
const imagePath = "/homepage/image/ZOR-PUB_il-corporate-membership.png";

const SectionHero: FC<SectionHeroProps> = ({ onClick }) => {
  return (
    <section className="bg-neutral-n0">
      <Container>
        <div className="flex flex-col desktop:grid desktop:grid-cols-2 gap-10">
          <div className="px-4 pt-5 pb-0 desktop:pt-[65px] desktop:pr-8 desktop:pl-[76px] desktop:pb-8">
            <div className="flex flex-col items-start gap-8 desktop:gap-6">
              <div className="flex flex-col items-start gap-4">
                <div className="bg-secondary-s200 px-2 py-1 rounded-lg">
                  <Text variant="body2" className="font-semibold">
                    Zora Health Corporate Membership
                  </Text>
                </div>

                <Text as="h1" variant="h2">
                  You Deserve Care. Your Company Thinks So Too.
                </Text>

                <Text variant="body" className="text-pretty">
                  Your company is invested in your health. With a corporate membership, you'll receive unlimited support from Care Navigators, all
                  access to expert-led courses, and exclusive discounts in the Shop.
                </Text>
              </div>

              <div className="space-y-4 w-full">
                <Button asChild variant="b2b_default" size="default" className="w-full desktop:w-auto desktop:min-w-55">
                  <Link href="/membership/eligibility">Check Your Eligibility</Link>
                </Button>

                <Button variant="b2b_secondary" className="w-full desktop:w-auto desktop:min-w-60 desktop:hidden" onClick={onClick}>
                  Refer Your Employer
                </Button>
              </div>
            </div>
          </div>

          <Image
            src={`${process.env.NEXT_PUBLIC_R2_BUCKET_URL}${imagePath}`}
            alt="Happy couple embracing at home, symbolising confidence and support through personalised fertility, menopause, and family health care with Zora Health."
            className="min-h-[250px] desktop:min-h-[463px] max-w-full max-h-full rounded-none aspect-auto"
            imageClassName="bg-left"
          />
        </div>
      </Container>
    </section>
  );
};

export default SectionHero;
