"use client";
import Container from "@/components/container";
import HeaderMobile from "@/components/header-mobile";
import NavbarDesktop from "@/components/navbar-desktop";
import { Text } from "@/components/ui/text";
import { CheckIcon } from "lucide-react";
import { type FC } from "react";

type PageWitMembershipProps = {};
const allAccessBenefits = ["Access to all courses in Learn", "Unlimited credits for Care Navigator Calls"];

const PageWitMembership: FC<PageWitMembershipProps> = () => {
  return (
    <div>
      <NavbarDesktop />
      <HeaderMobile
        title="Corporate Membership"
        onClickBackButton={() => {
          window.location.replace("/accounts");
        }}
      />

      <section className="bg-neutral-n0">
        <Container>
          <div className="px-4 py-15 desktop:px-19 desktop:py-15">
            <div className="space-y-4">
              <Text variant="h4">Corporate Membership</Text>

              <div className="grid grid-cols-1 desktop:grid-cols-3 gap-4">
                <div>
                  <div className="bg-secondary-s100 rounded-lg p-4 space-y-3">
                    <Text className="font-semibold text-neutral-n700">Care Navigator Calls</Text>
                    <Text variant="h5" className="text-neutral-n800">
                      Unlimited
                    </Text>
                  </div>
                </div>
                <div className="desktop:col-span-2 bg-neutral-n200 rounded-lg p-4 space-y-3">
                  <Text className="font-semibold text-neutral-n800">Corporate Benefits</Text>

                  <ul className="flex flex-col gap-4">
                    {allAccessBenefits.map((benefit) => (
                      <li key={benefit} className="flex flex-row items-start gap-2">
                        <div className="flex-none size-6 inline-flex items-center justify-center">
                          <div className="rounded-full size-4.5 inline-flex items-center justify-center bg-secondary-s800">
                            <CheckIcon size={14} className="text-white" />
                          </div>
                        </div>

                        <Text variant="body" className="flex-1">
                          {benefit}
                        </Text>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default PageWitMembership;
