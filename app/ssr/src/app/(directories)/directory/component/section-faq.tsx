import Container from "@/components/container";
import { Icon } from "@/components/icon";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { TDirectoryFaq } from "@/types/directories-directory";
import type { FC, ReactNode } from "react";

type SectionFaqProps = {
  items: Array<TDirectoryFaq>;
};

const Item = ({ id, question, answer }: { id: string; question: string; answer: ReactNode }) => {
  return (
    <AccordionItem value={id} className="last:border-b">
      <AccordionTrigger
        className="hover:no-underline items-start desktop:items-center pt-0 pb-6 desktop:py-6 cursor-pointer"
        customIcon={(open) => (
          <>
            <Icon size="xl" className={cn("transition-transform duration-200", open && "rotate-180 transform")}>
              {open ? "remove" : "add"}
            </Icon>
          </>
        )}
      >
        <Text as="h2" variant="h4" className="cursor-pointer">
          {question}
        </Text>
      </AccordionTrigger>
      <AccordionContent asChild>
        <div className="pb-4">{answer}</div>
      </AccordionContent>
    </AccordionItem>
  );
};

const SectionFaq: FC<SectionFaqProps> = ({ items }) => {
  if (items.length === 0) return null;

  return (
    <section className="px-0 desktop:px-19">
      <Container className="flex flex-col items-start desktop:items-center gap-8 px-4 desktop:px-19">
        <Text variant="h5" className="desktop:text-center">
          Frequently Asked Questions
        </Text>

        <div className="w-full desktop:w-192 max-w-full desktop:max-w-3xl">
          <Accordion type="single" collapsible className="w-full space-y-8">
            {items.map((item, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
              <Item key={index} id={`item-${index}`} question={item.question} answer={<Text>{item.answer}</Text>} />
            ))}
          </Accordion>
        </div>
      </Container>
    </section>
  );
};

export default SectionFaq;
