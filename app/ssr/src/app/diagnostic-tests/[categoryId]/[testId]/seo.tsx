import { HOW_IT_WORKS_CONTENT, TESTS } from "@/app/diagnostic-tests/[categoryId]/constants";
import { TEST_ASSESSMENTS_FERTILITY } from "@/app/diagnostic-tests/[categoryId]/constants/fertility";
import HideVisually from "@/components/hide-visually";
import { FC } from "react";

type SeoProps = {
  params: { categoryId: string; testId: string };
};

const Seo: FC<SeoProps> = async ({ params }) => {
  const { categoryId, testId } = await params;

  if (categoryId === "fertility") {
    const test = TESTS?.[categoryId]?.tests?.find((test) => test.id === testId);

    if (!test) return null;

    const getAssessments = () => {
      if (!test?.assessmentsGrouped) return [];
      const { for_her = {}, for_him = {} } = test.assessmentsGrouped;
      const herAssessments = Object.entries(for_her)
        .filter(([, value]) => value === true)
        .map(([key]) => key);
      const himAssessments = Object.entries(for_him)
        .filter(([, value]) => value === true)
        .map(([key]) => key);
      return [...herAssessments, ...himAssessments];
    };

    const assessmentKeys = getAssessments();
    const assessments = assessmentKeys.map((key) => TEST_ASSESSMENTS_FERTILITY[key as keyof typeof TEST_ASSESSMENTS_FERTILITY]).filter(Boolean);

    return (
      <HideVisually>
        <h1>{test.name}</h1>
        <p>{test.description}</p>
        <img src={`${process.env.NEXT_PUBLIC_APP_URL}${test.imagePath}`} alt={test.name} />

        <section aria-labelledby="included-heading">
          <h2 id="included-heading">What's Included in the {test.name}</h2>
          <ul>
            {assessments.map((assessment) => (
              <li key={assessment.name}>
                <strong>{assessment.name}</strong>
                <br />
                <p>{assessment.shortDescription}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="how-works-heading">
          <h2 id="how-works-heading">How the {test.name} Works</h2>
          <ul>
            {HOW_IT_WORKS_CONTENT.map((val, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
              <li key={index}>
                <strong>{val.title}</strong>
                <br />
                <p>{val.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="preparation-heading">
          <h2 id="preparation-heading">How to Prepare for the {test.name}</h2>
          <ul>
            {test.preparations.for_her.map((prep, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
              <li key={`her_${index}`}>
                <strong>{prep.question}</strong>
                <br />
                {/* biome-ignore lint/complexity/noUselessFragments: <explanation> */}
                <>{prep.answer}</>
              </li>
            ))}
            {test.preparations.for_him.map((prep, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
              <li key={`him_${index}`}>
                <strong>{prep.question}</strong>
                <br />
                {/* biome-ignore lint/complexity/noUselessFragments: <explanation> */}
                <>{prep.answer}</>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="testimonials-heading">
          <h2 id="testimonials-heading">How our {test.name} Helped Others</h2>
          <ul>
            {test.stories?.map((prep, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
              <li key={index}>
                <strong>{prep.name}</strong>
                <br />
                <blockquote>
                  <p>{prep.description}</p>
                </blockquote>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="is-the-right-test">
          <h2 id="is-the-right-test">Is the {test.name} Right for You?</h2>
          <p>You should consider this test if you:</p>
          <ul>
            {test.targets?.points?.map((prep, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
              <li key={index}>
                <p>{prep}</p>
              </li>
            ))}
          </ul>
        </section>
      </HideVisually>
    );
  }

  return null;
};

export default Seo;
