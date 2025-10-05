import ShowIf from "@/components/show-if";
import useBreakpoint, { Breakpoints } from "@/hooks/use-breakpoint";
import type { Pillar } from "@/types";

import { ContentDesktop } from "./content-desktop";
import { ContentMobile } from "./content-mobile";

const PILLARS: Pillar[] = [
  {
    image: "/assets/pillar-fertility-health-and-family-planning.svg",
    value: "fertility_health_and_family_planning",
    title: "Fertility Health & Family Planning",
    desciption: "Navigating the journey to parenthood, including contraception and fertility treatments",
  },
  {
    image: "/assets/pillar-menopause.svg",
    value: "menopause",
    title: "Menopause",
    desciption: "Addressing the physical, emotional, and hormonal changes associated with menopause.",
  },
  {
    image: "/assets/pillar-mens-health.svg",
    value: "mens_health",
    title: "Men’s Health",
    desciption: "Learn about male fertility, sexual health, and hormonal balance",
  },
  {
    image: "/assets/pillar-pregnancy-and-parenting.svg",
    value: "pregnancy_and_parenting",
    title: "Pregnancy & Parenting",
    desciption: "Embracing the transformative experience of pregnancy, childbirth, and early parenthood.",
  },
  {
    image: "/assets/pillar-reproductive-and-hormonal-health.svg",
    value: "female_wellness_and_hormonal_health",
    title: "Female Wellness & Hormonal Health",
    desciption: "Understand the interconnectedness of reproductive systems and hormonal influences",
  },
];

export const Component = () => {
  const breakpoint = useBreakpoint();

  return (
    <>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <ContentDesktop pillars={PILLARS} />
      </ShowIf>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <ContentMobile pillars={PILLARS} />
      </ShowIf>
    </>
  );
};
