import Container from "@/components/container";
import { Text } from "@/components/ui/text";
import { useBloodTest } from "@/hooks/use-blood-test";
import type { FC } from "react";

type SectionIntroProps = {};

const SectionIntro: FC<SectionIntroProps> = () => {
  const { category } = useBloodTest();
  if (!category) return null;

  return (
    <section className="bg-secondary-s100" data-name="section-intro">
      <Container className="px-4 py-25 desktop:px-19 desktop:py-35 space-y-8">
        <div className="grid grid-cols-1 desktop:grid-cols-2 gap-8 desktop:gap-16">
          <div className="space-y-2 desktop:space-y-4 desktop:pr-10">
            <Text as="h2" variant="h3" className="text-pretty">
              {category.intro.title}
            </Text>
            <Text variant="h5" className="text-secondary-s800 text-pretty">
              {category.intro.subtitle}
            </Text>
          </div>

          <div className="space-y-4">
            <Text variant="body">{category.intro.description}</Text>
            <Text variant="body">{category.intro.description2}</Text>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SectionIntro;
