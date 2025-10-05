import Container from "@/components/container";
import { Text } from "@/components/ui/text";
import type { FC } from "react";
import CardHelp from "./card-help";

type NavigateSectionHelpProps = {};

const items = [
  {
    title: "When to speak to a Care Navigator?",
    titleMobile: "When to speak to a Care Navigator",
    imageUrl: "/images/avatar-care-navigator.png",
    points: [
      "Understand the process, costs, and your options",
      "Find the best country and clinic based on your needs",
      "Equip yourself with the right questions to ask your doctor",
    ],
  },
  {
    title: "When to speak to a Doctor?",
    titleMobile: "When to speak to a GP or Specialist",
    imageUrl: "/images/avatar-doctor.png",
    points: [
      "Address your medical concerns or complications",
      "Seek medical treatment, prescriptions, or clinical advice",
      "Get a clinical diagnosis or reviewing test results",
    ],
  },
];

const NavigateSectionHelp: FC<NavigateSectionHelpProps> = () => {
  return (
    <section className="bg-background-bgn50">
      <Container className="px-4 py-20 desktop:px-19 desktop:py-25">
        <Text variant="h4">Not Sure Who to Talk To? Here's How We Can Help.</Text>

        <div className="grid grid-cols-1 desktop:grid-cols-2 gap-6 mt-6">
          {items.map((item, index) => (
            <CardHelp key={item.titleMobile} highlight={index === 0} {...item} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default NavigateSectionHelp;
