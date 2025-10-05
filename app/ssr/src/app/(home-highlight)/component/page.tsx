import SectionCta from "@/app/(home-highlight)/component/section-cta";
import SectionGallery from "@/app/(home-highlight)/component/section-gallery";
import SectionHero from "@/app/(home-highlight)/component/section-hero";
import SectionLearn from "@/app/(home-highlight)/component/section-learn";
import SectionNavigate from "@/app/(home-highlight)/component/section-navigate";
import SectionTest from "@/app/(home-highlight)/component/section-test";
import SectionWhyZora from "@/app/(home-highlight)/component/section-why-zora";
import Seo from "@/app/(home-highlight)/component/seo";
import { HIGHLIGHTS, THighlightSlug } from "@/app/(home-highlight)/constants";
import ButtonFloatingWhatsapp from "@/components/button-floating-whatsapp";
import HeaderMobile from "@/components/header-mobile";
import NavbarDesktop from "@/components/navbar-desktop";
import Wrapper from "@/components/wrapper";
import { notFound } from "next/navigation";
import type { FC } from "react";

type SharedPageProps = {
  slug?: THighlightSlug;
};

const SharedPage: FC<SharedPageProps> = ({ slug }) => {
  const highlight = !!slug && HIGHLIGHTS?.[slug];

  if (!highlight) return notFound();

  return (
    <Wrapper>
      <Seo highlight={highlight} />

      <NavbarDesktop />

      <HeaderMobile title={highlight.name} />

      <SectionHero highlight={highlight} />

      <SectionGallery slug={slug} />

      <SectionLearn highlight={highlight} />

      <SectionNavigate highlight={highlight} />

      <SectionTest highlight={highlight} slug={slug} />

      <SectionWhyZora />

      <SectionCta />

      <ButtonFloatingWhatsapp />
    </Wrapper>
  );
};

export default SharedPage;
