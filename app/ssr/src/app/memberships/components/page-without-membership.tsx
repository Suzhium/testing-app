"use client";
import { AdaptiveContent } from "@/components/adaptive-content";
import Container from "@/components/container";
import FormHubSpot from "@/components/form-hubspot";
import HeaderMobile from "@/components/header-mobile";
import { Icon } from "@/components/icon";
import NavbarDesktop from "@/components/navbar-desktop";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import Wrapper from "@/components/wrapper";
import { cn } from "@/lib/utils";
import { type FC, useState } from "react";
import SectionHero from "./section-hero";
import SectionReferEmployer from "./section-refer-employer";

type PageWithoutMembershipProps = {};
const portalId = "39769799";
const formId = "17dfc0e7-9b24-4439-aaba-28c211d2362c";

const Form = ({ targetId }: { targetId: string }) => <FormHubSpot portalId={portalId} formId={formId} targetId={targetId} />;

const PageWithoutMembership: FC<PageWithoutMembershipProps> = () => {
  const [showReferDialog, setShowReferDialog] = useState<boolean>(false);

  return (
    <Wrapper>
      <NavbarDesktop />
      <HeaderMobile
        title="Corporate Membership"
        onClickBackButton={() => {
          window.location.replace("/accounts");
        }}
      />

      <div className="space-y-10 pb-10">
        <SectionHero onClick={() => setShowReferDialog(true)} />

        <div className="space-y-8">
          <SectionReferEmployer onClick={() => setShowReferDialog(true)} />
        </div>
      </div>

      <div className={cn("bg-neutral-n0 fixed top-0 desktop:top-[98px] left-0 right-0 bottom-0 z-50 overflow-y-auto", !showReferDialog && "hidden")}>
        <AdaptiveContent
          desktop={
            <Container className="relative">
              <div className="absolute right-10 top-10">
                <Button variant="icon_secondary" size="icon_default" onClick={() => setShowReferDialog(false)}>
                  <Icon size="xl">close</Icon>
                </Button>
              </div>

              <div className="px-4 py-0 desktop:px-19 desktop:py-15 space-y-7">
                <div className="flex flex-col items-center gap-3">
                  <Text variant="h4">Refer Employer</Text>
                  <Text variant="body">Access exclusive benefits through your company</Text>
                </div>

                <Form targetId="hubspot-form-1" />
              </div>
            </Container>
          }
          mobile={
            <>
              <HeaderMobile
                hideBackButton
                title="Refer Employer"
                right={
                  <Button variant="ghost" size="icon" onClick={() => setShowReferDialog(false)}>
                    <Icon size="xl">close</Icon>
                  </Button>
                }
              />

              <div className="px-4 py-3 space-y-4">
                <Text variant="body">Access exclusive benefits through your company</Text>
                <Form targetId="hubspot-form-2" />
              </div>
            </>
          }
        />
      </div>
    </Wrapper>
  );
};

export default PageWithoutMembership;
