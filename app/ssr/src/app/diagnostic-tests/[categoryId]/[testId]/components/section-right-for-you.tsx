import Container from "@/components/container";
import ListItemHelp from "@/components/learn/list-item-help";
import { Text } from "@/components/ui/text";
import { useBloodTest } from "@/hooks/use-blood-test";
import type { FC } from "react";

type SectionNextStepsProps = {};

const SectionRightForYou: FC<SectionNextStepsProps> = () => {
  const { test } = useBloodTest();
  if (!test) return null;

  if (test.targets?.points?.length === 0) return null;

  return (
    <section className="bg-neutral-n0">
      <Container className="desktop:px-19 desktop:py-20 space-y-8">
        <div className="flex flex-col items-stretch desktop:flex-row justify-evenly gap-8 desktop:gap-10">
          <div className="flex items-center justify-center w-full desktop:w-[455px]">
            <img src={test.targets?.imagePath} alt="" className="w-full aspect-auto desktop:rounded-xl" />
          </div>

          <div className="flex-1 flex items-center px-4 pb-15 desktop:p-0">
            <div className="space-y-6">
              <div className="space-y-4">
                <Text variant="h4" className="text-pretty">
                  Is the {test.name} Right for You?
                </Text>

                <Text variant="body">You should consider this test if you:</Text>

                <ul className="flex flex-col gap-4">
                  {test.targets?.points?.map((point) => (
                    <ListItemHelp key={point} highlight>
                      {point}
                    </ListItemHelp>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SectionRightForYou;
