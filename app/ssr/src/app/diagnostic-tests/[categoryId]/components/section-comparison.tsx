import Container from "@/components/container";
import { Icon } from "@/components/icon";
import { Tip } from "@/components/tip";
import { Text } from "@/components/ui/text";
import { useBloodTest } from "@/hooks/use-blood-test";
import { cn } from "@/lib/utils";
import { type FC, Fragment } from "react";

type SectionComparisonProps = {};

const SectionComparison: FC<SectionComparisonProps> = () => {
  const { category, availableAssessments } = useBloodTest();
  if (!category || !availableAssessments) return null;

  const numCols = category.tests.length;
  const gridCols = `repeat(${numCols}, minmax(253px, 420px))`;

  return (
    <section className="bg-primary-p50" data-name="section-intro">
      <Container className="px-4 py-25 desktop:px-19 desktop:py-20 space-y-8">
        <Text variant="h4" className="text-pretty desktop:text-center">
          Compare Tests
        </Text>

        <div className="overflow-x-auto desktop:flex desktop:items-center desktop:justify-center">
          <div className="bg-neutral-n0 rounded-xl w-fit grid" style={{ gridTemplateColumns: gridCols, minWidth: numCols * 253 }}>
            {/* Header */}
            {category.tests.map((test) => (
              <Text
                asChild
                variant="subheading"
                className="p-6 text-center break-words whitespace-pre-line text-pretty border-b border-neutral-n200"
                key={`thead-${test.id}`}
              >
                <div>{test.name}</div>
              </Text>
            ))}

            {/* Who is this test for? (full row) */}
            <div
              className="col-span-full bg-neutral-n200 px-6 py-2 font-semibold border-b border-neutral-n200"
              style={{ gridColumn: `1 / span ${numCols}` }}
            >
              Who is this test for?
            </div>
            {category.tests.map((test) => (
              <Text
                asChild
                variant="body"
                className="p-6 text-center break-words whitespace-pre-line text-pretty border-b border-neutral-n200"
                key={`test-for-${test.id}`}
              >
                <div>{test.target}</div>
              </Text>
            ))}

            {/* What do I need to do? (full row) */}
            <div
              className="col-span-full bg-neutral-n200 px-6 py-2 font-semibold border-b border-neutral-n200"
              style={{ gridColumn: `1 / span ${numCols}` }}
            >
              What do I need to do?
            </div>
            {category.tests.map((test) => (
              <Text
                asChild
                variant="body"
                className="p-6 text-center break-words whitespace-pre-line text-pretty border-b border-neutral-n200"
                key={`test-todo-${test.id}`}
              >
                <div>{test.todo}</div>
              </Text>
            ))}

            {/* What does it assess? */}
            <div
              className="col-span-full bg-neutral-n200 px-6 py-2 font-semibold border-b border-neutral-n200"
              style={{ gridColumn: `1 / span ${numCols}` }}
            >
              What does it assess?
            </div>
            {Object.keys(availableAssessments).map((assKey) => {
              const assessment = availableAssessments[assKey];
              return (
                <Fragment key={`test-assessment-${assKey}`}>
                  {/* Assessment name row */}
                  <div className="col-span-full p-6 pb-4 border-b border-neutral-n200" style={{ gridColumn: `1 / span ${numCols}` }}>
                    <div className="flex items-center gap-1">
                      {assessment.name}
                      <Tip content={assessment.description} className="leading-0">
                        <Icon variant="filled" size="sm" className="text-neutral-n700 leading-0">
                          info
                        </Icon>
                      </Tip>
                    </div>
                  </div>
                  {/* Assessment icons row */}
                  {category.tests.map((test) => {
                    const assessmentKeys = Object.values(test?.assessmentsGrouped || {})
                      .flatMap((group) => Object.entries(group || {}))
                      .filter(([_, value]) => value === true)
                      .map(([key]) => key);

                    const isIncluded = assessmentKeys.includes(assKey);

                    return (
                      <Text
                        asChild
                        variant="body"
                        className="p-6 text-center break-words whitespace-pre-line text-pretty border-b border-neutral-n200"
                        key={`test-assessment-${assKey}-detail-${test.id}`}
                      >
                        <div>
                          <Icon
                            size="xl"
                            variant="filled"
                            className={cn(isIncluded && "text-system-success-500", !isIncluded && "text-neutral-n600")}
                            title={`${assessment.name} is ${isIncluded ? "included" : "not included"} in ${test.name}`}
                          >
                            {isIncluded ? "check_circle" : "cancel"}
                          </Icon>
                        </div>
                      </Text>
                    );
                  })}
                </Fragment>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SectionComparison;
