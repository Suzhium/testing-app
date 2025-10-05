import { WHY_ZORA } from "@/app/(home-highlight)/constants";
import Container from "@/components/container";
import { Icon } from "@/components/icon";
import { Text } from "@/components/ui/text";
import type { FC } from "react";

type SectionWhyZoraProps = {};

const SectionWhyZora: FC<SectionWhyZoraProps> = () => {
  return (
    <section className="bg-neutral-n200">
      <Container className="px-4 py-20 desktop:px-43 desktop:py-25 space-y-8">
        <Text as="h2" variant="h3" className="desktop:text-center">
          Why Zora?
        </Text>

        <div className="grid grid-cols-1 desktop:grid-cols-2 gap-6">
          {WHY_ZORA.map((c) => {
            return (
              <div key={c.title} className="bg-neutral-n0 p-5 rounded-xl space-y-2">
                <div className="space-y-4">
                  <Icon variant="filled" size="2xl" className="text-primary-p500">
                    {c.icon}
                  </Icon>
                  <Text variant="h6">{c.title}</Text>
                </div>
                <Text variant="body">{c.description}</Text>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default SectionWhyZora;
