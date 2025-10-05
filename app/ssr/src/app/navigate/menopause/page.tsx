import ButtonFloatingWhatsapp from "@/components/button-floating-whatsapp";
import type { FC } from "react";
import SectionFeaturedIn from "../../../components/learn/section-featured-in";
import NavigateSectionBookCall from "../components/section-book-call";
import NavigateSectionFeature from "../components/section-feature";
import NavigateSectionHelp from "../components/section-help";
import NavigateSectionHero from "../components/section-hero";

type CareMenopauseProps = {};

const CareMenopause: FC<CareMenopauseProps> = () => {
  return (
    <>
      <NavigateSectionHero alt="Care navigator speaking to a patient, providing expert guidance on menopause care." />
      <SectionFeaturedIn />
      <NavigateSectionFeature activeTabKey="menopause" />
      <NavigateSectionHelp />
      <NavigateSectionBookCall />

      <ButtonFloatingWhatsapp mobileHasBottomNavbar />
    </>
  );
};

export default CareMenopause;
