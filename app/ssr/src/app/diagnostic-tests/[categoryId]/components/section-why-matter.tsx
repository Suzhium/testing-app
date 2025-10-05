import Container from "@/components/container";
import { Icon } from "@/components/icon";
import { Text } from "@/components/ui/text";
import { useBloodTest } from "@/hooks/use-blood-test";
import { type FC } from "react";

type SectionNextStepsProps = {};

const SectionWhyMatter: FC<SectionNextStepsProps> = () => {
  const { category } = useBloodTest();
  if (!category) return null;

  return (
    <section className="bg-neutral-n0" data-name="section-why-matter">
      <Container className="px-4 py-25 desktop:px-19 desktop:py-35 space-y-8">
        <div className="grid grid-cols-1 desktop:grid-cols-2 gap-8 desktop:gap-0">
          <div className="space-y-2 desktop:space-y-4 desktop:pr-26">
            <Text as="h2" variant="h3" className="text-pretty">
              Why it Matters
            </Text>
            <Text variant="h5" className="text-primary-p500 text-pretty">
              When you understand your body, you're better equipped to care for it.
            </Text>
          </div>

          <div className="grid grid-cols-1 desktop:grid-cols-2 gap-4 desktop:gap-x-4 desktop:gap-y-7">
            {category.whyMatterItems.map((item, index) => {
              return (
                // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                <div key={index} className="flex flex-row desktop:flex-col gap-3 desktop:gap-2 p-4 rounded-xl bg-primary-p50">
                  <Icon variant="filled" size="xl" className="text-primary-p500">
                    {item.icon}
                  </Icon>
                  <Text variant="body" className="font-medium">
                    {item.text}
                  </Text>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SectionWhyMatter;
