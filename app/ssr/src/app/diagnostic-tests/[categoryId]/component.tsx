"use client";

import SectionAvailableTests from "@/app/diagnostic-tests/[categoryId]/components/section-available-tests";
import SectionComparison from "@/app/diagnostic-tests/[categoryId]/components/section-comparison";
import SectionFollowUpCta from "@/app/diagnostic-tests/[categoryId]/components/section-follow-up-cta";
import SectionIntro from "@/app/diagnostic-tests/[categoryId]/components/section-intro";
import SectionWhyMatter from "@/app/diagnostic-tests/[categoryId]/components/section-why-matter";
import ButtonFloatingWhatsapp from "@/components/button-floating-whatsapp";
import NavbarDesktop from "@/components/navbar-desktop";
import Wrapper from "@/components/wrapper";
import { BloodTestProvider, useBloodTest } from "@/hooks/use-blood-test";
import { TTestCategory } from "@/types/diagnostic-tests";
import { useParams } from "next/navigation";
import { type FC, useEffect } from "react";

type ContentProps = {};

const Content: FC<ContentProps> = () => {
  const { categoryId } = useParams<{ categoryId: TTestCategory }>();
  const { category, setCategoryById } = useBloodTest();

  useEffect(() => {
    setCategoryById(categoryId);
  }, []);

  if (!category) return null;

  return (
    <Wrapper withMobileNavbar>
      <NavbarDesktop />

      {/* Available tests */}
      <SectionAvailableTests />

      {/* Comparison Section */}
      <SectionComparison />

      {/* Trying to understand your fertility? OR Suspect you're in perimenopause or menopause? */}
      <SectionIntro />

      {/* Why it Matters */}
      <SectionWhyMatter />

      {/* Not Sure Which Test is Right for You?*/}
      <SectionFollowUpCta />

      <ButtonFloatingWhatsapp mobileHasBottomNavbar />
    </Wrapper>
  );
};

const Component: FC<ContentProps> = () => (
  <BloodTestProvider>
    <Content />
  </BloodTestProvider>
);

export default Component;
