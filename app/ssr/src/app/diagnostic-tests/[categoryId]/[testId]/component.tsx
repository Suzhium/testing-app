"use client";

import SectionFaqs from "@/app/diagnostic-tests/[categoryId]/[testId]/components/section-faqs";
import SectionHero from "@/app/diagnostic-tests/[categoryId]/[testId]/components/section-hero";
import SectionHowItWorks from "@/app/diagnostic-tests/[categoryId]/[testId]/components/section-how-it-works";
import SectionHowToPrepare from "@/app/diagnostic-tests/[categoryId]/[testId]/components/section-how-to-prepare";
import SectionOtherTest from "@/app/diagnostic-tests/[categoryId]/[testId]/components/section-other-tests";
import SectionRightForYou from "@/app/diagnostic-tests/[categoryId]/[testId]/components/section-right-for-you";
import SectionStories from "@/app/diagnostic-tests/[categoryId]/[testId]/components/section-stories";
import SectionWhatsIncluded from "@/app/diagnostic-tests/[categoryId]/[testId]/components/section-whats-included";
import SectionNotSure from "@/app/diagnostic-tests/[categoryId]/components/section-follow-up-cta";
import ButtonFloatingWhatsapp from "@/components/button-floating-whatsapp";
import NavbarDesktop from "@/components/navbar-desktop";
import Wrapper from "@/components/wrapper";
import { BloodTestProvider, useBloodTest } from "@/hooks/use-blood-test";
import { TTestCategory } from "@/types/diagnostic-tests";
import { useParams, useRouter } from "next/navigation";
import { type FC, useEffect } from "react";

type ContentProps = {};

const Content: FC<ContentProps> = () => {
  const router = useRouter();
  const { test } = useBloodTest();
  if (!test) return null;

  const goBack = () => {
    // Navigate back to the previous page
    if (window.history.length > 1) router.back();
    // Redirect to the fallback route (e.g., accounts) if no history is available
    else router.push("/");
  };

  return (
    <Wrapper withMobileNavbar>
      <NavbarDesktop />

      <SectionHero onClickBackButton={goBack} />

      {/* What's Included in the ... */}
      <SectionWhatsIncluded />

      {/* How the ... Works */}
      <SectionHowItWorks />

      {/* How to Prepare for the ... */}
      <SectionHowToPrepare />

      {/* How Our ... Helped Others */}
      <SectionStories />

      {/* Is the ... Right for You? */}
      <SectionRightForYou />

      {/* Policies & Disclaimers */}
      <SectionFaqs />

      {/* Looking for Other ... Testing Options? */}
      <SectionOtherTest />

      {/* Still Have Questions? */}
      <SectionNotSure />

      <ButtonFloatingWhatsapp mobileHasBottomNavbar />
    </Wrapper>
  );
};

const LayoutContent = ({ children }: { children: React.ReactNode }) => {
  const { categoryId, testId } = useParams<{ categoryId: TTestCategory; testId: string }>();
  const { category, setCategoryById, test, setTestId } = useBloodTest();

  useEffect(() => {
    setCategoryById(categoryId);
    setTestId(testId, categoryId);
  }, []);

  if (!category || !test) return null;

  return <>{children}</>;
};

const Component: FC<ContentProps> = () => (
  <BloodTestProvider>
    <LayoutContent>
      <Content />
    </LayoutContent>
  </BloodTestProvider>
);

export default Component;
