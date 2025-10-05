import { AdaptiveContent } from "@/components/adaptive-content";
import Container from "@/components/container";
import { Icon } from "@/components/icon";
import { Text } from "@/components/ui/text";
import type { FC } from "react";

type SectionPartnerWithTeamProps = {};

const items: Array<{
  title: string;
  description: string;
  icon: string;
}> = [
  {
    title: "Personalised Care Navigation",
    description: "Expert guidance to choose the right care provider, process, costs, & regulations.",
    icon: "volunteer_activism",
  },
  {
    title: "128+ Clinic Partners, 16 Countries",
    description: "From consultations, diagnostics & telehealth — all your health needs in one place.",
    icon: "globe_location_pin",
  },
  {
    title: "Trusted, Reliable Resources",
    description: "Feel confident & make better decisions with our verified courses and curated marketplace.",
    icon: "verified_user",
  },
];

const SectionPartnerWithTeam: FC<SectionPartnerWithTeamProps> = () => {
  return (
    <section className="bg-neutral-n0">
      <Container>
        <div className="px-4 py-15 desktop:px-19 desktop:py-25">
          <div className="flex flex-col items-center justify-center gap-6 desktop:gap-10">
            <Text as="h2" variant="h3" className="text-left desktop:text-center">
              Partner With A Team That Understand Your Needs
            </Text>

            <div className="grid grid-cols-1 desktop:grid-cols-3 gap-10 w-full">
              {items.map((item) => {
                return (
                  <div key={item.title} className="flex flex-row desktop:flex-col items-center gap-4">
                    <div>
                      <AdaptiveContent
                        desktop={
                          <Icon variant="filled" size="4xl" className="text-primary-p500">
                            {item.icon}
                          </Icon>
                        }
                        mobile={
                          <Icon variant="filled" size="3xl" className="text-primary-p500">
                            {item.icon}
                          </Icon>
                        }
                      />
                    </div>

                    <div className="flex flex-col items-start justify-items-start desktop:items-center desktop:justify-items-center gap-2">
                      <Text variant="h6" className="text-left text-balance desktop:text-center desktop:w-10/12">
                        {item.title}
                      </Text>

                      <Text variant="body" className="text-left desktop:text-center">
                        {item.description}
                      </Text>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SectionPartnerWithTeam;
