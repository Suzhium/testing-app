"use client";

import { type FC } from "react";

import HeaderMobile from "@/components/header-mobile";
import NavbarDesktop from "@/components/navbar-desktop";
import { Text } from "@/components/ui/text";

import Wrapper from "@/components/wrapper";
import CarouselCourses from "./components/carousel-courses";

type SubscriptionProps = {};

const Subscription: FC<SubscriptionProps> = () => {
  return (
    <Wrapper withMobileNavbar>
      <NavbarDesktop />
      <HeaderMobile className="desktop:hidden" title="Manage Learn Subscription" />

      <section className="w-full max-w-7xl mx-auto p-0 pb-[83px] desktop:py-12 space-y-8">
        <div className="space-y-4 px-4 desktop:px-19">
          <Text variant="h3" className="hidden desktop:block">
            Manage Learn Subscription
          </Text>
          <Text variant="body">Get 12 months of expert-led courses on egg freezing, IVF, and menopause with step-by-step guidance.</Text>
        </div>

        <div>
          <CarouselCourses />
        </div>
      </section>
    </Wrapper>
  );
};

export default Subscription;
