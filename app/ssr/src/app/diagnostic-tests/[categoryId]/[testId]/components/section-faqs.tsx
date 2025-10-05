import { TEST_FAQS } from "@/app/diagnostic-tests/[categoryId]/constants";
import Container from "@/components/container";
import { Icon } from "@/components/icon";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";
import { type FC, Fragment, type ReactNode } from "react";

type SectionFaqsProps = {};

const Item = ({ id, question, answer }: { id: string; question: string; answer: ReactNode }) => {
  return (
    <AccordionItem value={id} className="border-0 w-full bg-neutral-n0 rounded-xl px-6 py-6">
      <AccordionTrigger className="group hover:no-underline items-center desktop:items-center cursor-pointer p-0" customIcon={() => <></>}>
        <Text variant="subheading" className="cursor-pointer">
          {question}
        </Text>

        <div className="">
          <Icon size="xl" className="group-data-[state=closed]:block group-data-[state=open]:hidden">
            add
          </Icon>
          <Icon size="xl" className="group-data-[state=open]:block group-data-[state=closed]:hidden">
            remove
          </Icon>
        </div>
      </AccordionTrigger>

      <AccordionContent asChild className="p-0!">
        <div className="space-y-4 mt-4">
          <Separator />
          {answer}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

const SectionFaqs: FC<SectionFaqsProps> = () => {
  return (
    <section className="bg-neutral-n100">
      <Container className="flex flex-col items-start desktop:items-center gap-6 px-4 desktop:px-19 py-20">
        <Text variant="h4" className="desktop:text-center">
          Policies & Disclaimers
        </Text>

        <div className="max-w-3xl w-full">
          <Accordion type="multiple" className="w-full space-y-8" defaultValue={["faq-0"]}>
            {TEST_FAQS.map((faq, index) => {
              return (
                <Fragment key={faq.question}>
                  <Item id={`faq-${index}`} question={faq.question} answer={faq.answer} />
                </Fragment>
              );
            })}
          </Accordion>
        </div>
      </Container>
    </section>
  );
};

export default SectionFaqs;
