import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { useBloodTest } from "@/hooks/use-blood-test";
import { cn } from "@/lib/utils";
import { type FC, useState } from "react";

type SectionHowToPrepareProps = {};

const SectionHowToPrepare: FC<SectionHowToPrepareProps> = () => {
  const { test } = useBloodTest();
  if (!test) return null;

  const hasForHer = !!test.preparations.for_her && Object.values(test.preparations.for_her).some(Boolean);
  const hasForHim = !!test.preparations.for_him && Object.values(test.preparations.for_him).some(Boolean);

  // State for active group
  const [activeGroup, setActiveGroup] = useState<"for_her" | "for_him">("for_her");

  const preparations = activeGroup === "for_her" ? test.preparations.for_her : test.preparations.for_him;

  if (!preparations) return null;

  return (
    <section className="bg-[#F5F6FA]">
      <Container className="flex flex-col items-start desktop:items-center gap-20 px-4 desktop:px-19 py-25">
        <div className="space-y-6">
          <Text variant="h4">How to Prepare for the {test.name} Works</Text>

          {hasForHer && hasForHim && (
            <div className="flex items-center justify-start desktop:justify-center gap-2">
              <Button variant={activeGroup === "for_her" ? "default" : "secondary"} className="h-10" onClick={() => setActiveGroup("for_her")}>
                For Her
              </Button>
              <Button
                variant={activeGroup === "for_him" ? "b2b_default" : "b2b_secondary"}
                className="h-10"
                onClick={() => setActiveGroup("for_him")}
              >
                For Him
              </Button>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-20 desktop:gap-9">
          {preparations.map((item, index) => (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
              key={index}
              className="relative"
            >
              <div
                className={cn(
                  "relative inline-flex w-full",
                  item.side === "LEFT" && "justify-start",
                  item.side === "RIGHT" && "justify-end",
                  item.side === "CENTER" && "justify-center",
                )}
              >
                <Card
                  className={cn(
                    "relative bg-neutral-n0 border-none shadow-none desktop:m-0 p-0 desktop:w-4/5",
                    (item.side === "LEFT" || item.side === "CENTER") && "ml-4.5",
                    item.side === "RIGHT" && "mr-4.5",
                  )}
                >
                  <div
                    className={cn(
                      "absolute top-0 size-20 -translate-y-2/3 desktop:-translate-y-3/5",
                      (item.side === "LEFT" || item.side === "CENTER") && "left-0 desktop:-translate-x-3/5",
                      item.side === "RIGHT" && "right-0 desktop:translate-x-3/5",
                    )}
                  >
                    <img src={item.imagePath} alt="" className="size-18 desktop:size-20" />
                  </div>
                  <CardContent className="p-5 space-y-2">
                    <Text variant="subheading">{item.question}</Text>
                    {item.answer}
                  </CardContent>
                </Card>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default SectionHowToPrepare;
