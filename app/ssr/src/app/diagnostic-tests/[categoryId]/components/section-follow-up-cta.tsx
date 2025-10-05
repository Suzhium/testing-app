import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { useBloodTest } from "@/hooks/use-blood-test";
import Link from "next/link";
import type { FC } from "react";

type SectionFollowUpCtaProps = {};

const SectionFollowUpCta: FC<SectionFollowUpCtaProps> = () => {
  const { category, test } = useBloodTest();
  if (!category) return null;

  const cta = test?.followUpCta || category.followUpCta;

  return (
    <section className="bg-[#D6D6FF]" data-name="section-follow-up-cta">
      <Container className="px-4 py-20 desktop:pb-0 desktop:px-19 desktop:pt-0 space-y-8">
        <div className="flex flex-col desktop:flex-row justify-evenly gap-10 desktop:gap-[133px]">
          <div className="flex items-center gap-6 w-full desktop:w-[522px]">
            <div className="space-y-6 text-left">
              <div className="col-span-1 space-y-4">
                <Text variant="h4" className="text-pretty">
                  {cta.title}
                </Text>
                <Text variant="body">{cta.description}</Text>
              </div>

              <Button variant="b2b_default" className="px-10!">
                <Link href={cta.ctaLink}>{cta.ctaLabel}</Link>
              </Button>
            </div>
          </div>

          <div className="hidden desktop:flex items-center justify-center">
            <div className="w-[240px] desktop:w-[320px]">
              <img src="/images/avatar-doctor-square.webp" alt="" className="w-full aspect-square" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SectionFollowUpCta;
