import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";
import { useBloodTest } from "@/hooks/use-blood-test";
import { cn } from "@/lib/utils";
import { TTestAssessments, TTestAssessmentsGrouped } from "@/types/diagnostic-tests";
import type { FC } from "react";
import { Fragment, useState } from "react";

type SectionWhatsIncludedProps = {};

const SectionWhatsIncluded: FC<SectionWhatsIncludedProps> = () => {
  const { category, test, availableAssessments } = useBloodTest();
  if (!category || !test || !availableAssessments) return null;

  const assessmentsGrouped: TTestAssessmentsGrouped = test?.assessmentsGrouped ?? { for_her: {}, for_him: {} };
  const hasForHer = !!assessmentsGrouped.for_her && Object.values(assessmentsGrouped.for_her).some(Boolean);
  const hasForHim = !!assessmentsGrouped.for_him && Object.values(assessmentsGrouped.for_him).some(Boolean);

  // State for active group
  const [activeGroup, setActiveGroup] = useState<"for_her" | "for_him">("for_her");

  // Get assessment keys based on active group
  const assessmentKeys = assessmentsGrouped[activeGroup]
    ? Object.entries(assessmentsGrouped[activeGroup] || {})
        .filter(([_, value]) => value === true)
        .map(([key]) => key)
    : [];

  const assesmentsIncluded: TTestAssessments = assessmentKeys.reduce((acc, key) => {
    acc[key as keyof TTestAssessments] = availableAssessments[key as keyof typeof availableAssessments];
    return acc;
  }, {} as TTestAssessments);

  const assessmentsCount = Object.keys(assesmentsIncluded).length;

  if (assessmentsCount === 0) return null;

  return (
    <section className="bg-neutral-n200">
      <Container className="flex flex-col items-start desktop:items-center gap-6 px-4 desktop:px-19 py-25">
        <div className="space-y-6">
          <div className="space-y-4">
            <Text as="h2" variant="h4" className="desktop:text-center">
              What's Included in the {test.name}
            </Text>

            {test.assessmentDescription && (
              <Text variant="body" className="desktop:text-center">
                {test.assessmentDescription}
              </Text>
            )}
          </div>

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

        <div className="flex flex-col items-center gap-10">
          <div className={cn("grid grid-cols-1 desktop:grid-cols-2 gap-6 w-full", assessmentsCount === 1 && "desktop:w-[744px]")}>
            {Object.entries(assesmentsIncluded).map(([key, value]) => (
              <Fragment key={key}>
                {value ? (
                  <Card
                    className={cn(
                      "flex flex-col gap-2 pt-4 bg-neutral-n0 border-none shadow-none",
                      assessmentsCount === 1 ? "col-span-2" : "col-span-1",
                    )}
                  >
                    <CardHeader>
                      <CardTitle>
                        <Text variant="subheading">{value.name}</Text>
                      </CardTitle>
                    </CardHeader>
                    <div className="px-6">
                      <Separator />
                    </div>
                    <CardContent>
                      <Text variant="body">{value.description}</Text>
                    </CardContent>
                  </Card>
                ) : null}
              </Fragment>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SectionWhatsIncluded;
