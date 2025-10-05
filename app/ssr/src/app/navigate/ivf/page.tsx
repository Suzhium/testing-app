import ButtonFloatingWhatsapp from "@/components/button-floating-whatsapp";
import type { FC } from "react";
import SectionFeaturedIn from "../../../components/learn/section-featured-in";
import NavigateSectionBookCall from "../components/section-book-call";
import NavigateSectionFeature from "../components/section-feature";
import NavigateSectionHelp from "../components/section-help";
import NavigateSectionHero from "../components/section-hero";

type CareIvfProps = {};

const CareIvf: FC<CareIvfProps> = () => {
  return (
    <>
      <NavigateSectionHero alt="Care navigator speaking to a patient, providing expert guidance on IVF treatments." />
      <SectionFeaturedIn />
      <NavigateSectionFeature activeTabKey="ivf" />
      <NavigateSectionHelp />
      <NavigateSectionBookCall />

      <ButtonFloatingWhatsapp mobileHasBottomNavbar />
    </>
  );
};

export default CareIvf;
