"use server";

import ButtonFloatingWhatsapp from "@/components/button-floating-whatsapp";
import HeaderMobileNavbar from "@/components/header-mobile-navbar";
import SectionFeaturedIn from "@/components/learn/section-featured-in";
import SectionGlobalPartners from "@/components/learn/section-global-partners";
import NavbarDesktop from "@/components/navbar-desktop";
import Wrapper from "@/components/wrapper";
import { type FC } from "react";
import SectionFeatures from "./components/section-features";
import SectionHero from "./components/section-hero";
import SectionHighlight from "./components/section-highlight";
import SectionLetsTalk from "./components/section-lets-talk";
import SectionPartnerWithTeam from "./components/section-partner-with-team";
import SectionTestimonials from "./components/section-testimonials";

type HomePageProps = {};

const HomePage: FC<HomePageProps> = () => {
  return (
    <Wrapper withMobileNavbar>
      <NavbarDesktop />
      <HeaderMobileNavbar />

      {/* Take Control of Your Fertility, Menopause & Family Health */}
      <SectionHero />

      {/* Tired of endless Googling and conflicting advice? You're not alone. */}
      <SectionHighlight />

      {/* Everything You Need, All In One Platform */}
      <SectionFeatures />

      {/* Featured In Leading Media Outlets */}
      <SectionFeaturedIn />

      {/* Partner With A Team That Understand Your Needs */}
      <SectionPartnerWithTeam />

      {/* Care You Can Always Count On */}
      <SectionTestimonials />

      {/* Our Global Partners */}
      <SectionGlobalPartners />

      {/* Understanding Your Health Can Feel Like a Complex Maze. We've Got the Map for You. */}
      <SectionLetsTalk />
      <ButtonFloatingWhatsapp mobileHasBottomNavbar />
    </Wrapper>
  );
};

export default HomePage;
