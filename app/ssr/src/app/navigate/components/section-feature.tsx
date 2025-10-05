"use client";

import Container from "@/components/container";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import type { FC } from "react";
import CardFeature from "./card-feature";
import CarouselStories, { type CarouselStoriesProps } from "./carousel-stories";

type TabKey = "egg-freezing" | "ivf" | "menopause";

type NavigateSectionFeatureProps = {
  activeTabKey: TabKey;
};

const tabs: Record<
  TabKey,
  {
    label?: string;
    labelShort?: string;
    features?: { imagePath: string; imageAlt: string; title: string; description: string }[];
    storylabel: string;
    stories?: CarouselStoriesProps["stories"];
  }
> = {
  "egg-freezing": {
    label: "Egg Freezing",
    labelShort: "Egg Freezing",
    features: [
      {
        imagePath: "/homepage/image/ZOR-PUB_image_2.webp",
        imageAlt: "Two women having a discussion about egg freezing options over coffee.",
        title: "Personalised Guidance for Egg Freezing & Fertility Preservation",
        description:
          "We help you understand the process, estimated timelines, expected costs, and whether to freeze locally or overseas. You'll also gain clarity on essential considerations like legal regulations, logistics and what each step involves.",
      },
      {
        imagePath: "/homepage/image/ZOR-PUB_image_3.webp",
        imageAlt: "Couple reviewing clinic options for egg freezing with a consultant.",
        title: "Finding the Right Country, Clinic & Doctor for Egg Freezing",
        description:
          "Get expert recommendations based on your location, budget, and personal goals. We help you evaluate the best options across countries and clinics, making choosing a trusted doctor and a care path that fits your life easier.",
      },
      {
        imagePath: "/homepage/image/ZOR-PUB_image_4.webp",
        imageAlt: "Woman feeling empowered and relaxed after learning about egg freezing.",
        title: "Preparing Emotionally & Financially for Your Egg Freezing Journey",
        description:
          "You'll receive support beyond the medical, including emotional preparation, financial planning, and knowing what questions to ask. We break down real costs upfront and help you feel confident, calm, and fully equipped before you begin.",
      },
    ],
    storylabel: "Real Stories From Those Who Trusted Us for Egg Freezing",
    stories: [
      {
        content:
          '"I was completely overwhelmed by the idea of egg freezing, but my Care Navigator made everything so much easier. They walked me through every step, helped me find a clinic that fit my budget, and gave me the confidence to finally take the next step."',
        sender: "Huishan, 28",
        imagePath: "/images/avatar-navigate-huishan.webp",
      },
      {
        content:
          '"I didn\'t even know where to start with egg freezing, but my Care Navigator guided me through it all. They helped me understand the costs upfront and matched me with a clinic that was convenient and affordable. I finally feel in control of my future."',
        sender: "Sarah, 34",
        imagePath: "/images/avatar-navigate-sarah.webp",
      },
      {
        content:
          '"The emotional side of egg freezing was harder than I expected, but my Care Navigator really supported me. They helped me figure out the right questions to ask my doctor and made sure I understood every step of the process."',
        sender: "Dewi, 39",
        imagePath: "/images/avatar-navigate-dewi.webp",
      },
    ],
  },
  ivf: {
    label: "In-Vitro Fertilization (IVF)",
    labelShort: "IVF",
    features: [
      {
        imagePath: "/homepage/image/ZOR-PUB_image_5.webp",
        imageAlt: "Happy couple feeling hopeful after learning about IVF options.",
        title: "Personalised Guidance for IVF & Fertility Treatment",
        description:
          "Understand your IVF options, treatment timelines, cost estimates, and whether to undergo the process locally or abroad. We will walk you through each step and clarify medical, legal, and logistical considerations.",
      },
      {
        imagePath: "/homepage/image/ZOR-PUB_image_6.webp",
        imageAlt: "Couple consulting with a care navigator about IVF treatment plans.",
        title: "Choosing the Right Country, Clinic & Specialist for IVF",
        description:
          "We help you navigate international and local options based on your goals, budget, and timeline. From selecting a country to connecting with reputable clinics and trusted doctors, we make it easier to choose the path that best fits you.",
      },
      {
        imagePath: "/homepage/image/ZOR-PUB_image_7.webp",
        imageAlt: "Couple feeling reassured after planning their IVF journey with expert guidance.",
        title: "Emotional & Financial Readiness for IVF",
        description:
          "Receive expert support to prepare mentally, emotionally, and financially. Understand the real costs upfront, feel equipped with the right questions to ask, and get guidance on handling the emotional demands of the journey, so you feel confident from day one.",
      },
    ],
    storylabel: "Real Stories From Those Who Trusted Us for IVF",
    stories: [
      {
        content:
          '"Starting IVF felt so overwhelming, but my Care Navigator gave me clarity and support. They walked me through the process, helped me understand the costs, and even gave me advice on comparing clinics. I finally felt prepared."',
        sender: "Shermaine, 34",
        imagePath: "/images/avatar-navigate-shermaine.webp",
      },
      {
        content:
          '"My Care Navigator helped me feel confident about IVF. They explained the process step-by-step, helped me plan for the costs, and even guided me through finding a clinic overseas that matched my needs."',
        sender: "Diego, 36 & Camille, 34",
        imagePath: "/images/avatar-navigate-diego-camille.webp",
      },
      {
        content:
          '"IVF can be so stressful, but having a Care Navigator made such a difference. They helped me understand the treatment options, answered all my questions, and gave me the confidence to keep going."',
        sender: "Akshay, 39 & Rishika, 33",
        imagePath: "/images/avatar-navigate-akshay-rishika.webp",
      },
    ],
  },
  menopause: {
    label: "Menopause",
    labelShort: "Menopause",
    features: [
      {
        imagePath: "/homepage/image/ZOR-PUB_image_8.webp",
        imageAlt: "Group of smiling women feeling supported through menopause care.",
        title: "Personalised Guidance for Navigating Perimenopause & Menopause",
        description:
          "We will guide you through your perimenopause and menopause care journey, from understanding symptoms to exploring treatment and lifestyle options. Receive clear, expert-led guidance on what to expect and how to manage the changes confidently.",
      },
      {
        imagePath: "/homepage/image/ZOR-PUB_image_9.webp",
        imageAlt: "Couple discussing menopause treatment options with a consultant.",
        title: "Finding the Right Care Team & Support Network for Menopause",
        description:
          "Based on your needs, budget, and location, we will recommend trusted local or international clinics, specialists, and resources. Whether you're seeking HRT support, lifestyle adjustments, or holistic care, we'll help you make informed choices easily.",
      },
      {
        imagePath: "/homepage/image/ZOR-PUB_image_10.webp",
        imageAlt: "Woman feeling confident and relaxed after learning about menopause treatment options.",
        title: "Feeling Prepared for Every Stage of Menopause",
        description:
          "With expert support, you'll feel equipped to handle physical and emotional shifts. We provide cost transparency, practical tools, and the right questions to ask your doctor — so you can move forward with clarity, control, and peace of mind.",
      },
    ],
    storylabel: "Real Stories From Those Who Trusted Us for Menopause",
    stories: [
      {
        content:
          '"I felt so lost when I started experiencing menopause symptoms, but my Care Navigator helped me understand what was happening and what my options were. They even helped me find a specialist who truly listened to me."',
        sender: "Doris, 48",
        imagePath: "/images/avatar-navigate-doris.webp",
      },
      {
        content:
          '"My Care Navigator helped me feel more in control of my body. They explained the treatment options clearly, helped me understand the costs upfront, and made sure I was prepared for my doctor visit."',
        sender: "Celest, 44",
        imagePath: "/images/avatar-navigate-celest.webp",
      },
      {
        content:
          '"Dealing with menopause was overwhelming, but my Care Navigator gave me clarity and support. They helped me explore hormone therapy options and connected me with a clinic that really suited my needs."',
        sender: "Pooja, 41",
        imagePath: "/images/avatar-navigate-pooja.webp",
      },
    ],
  },
};

const NavigateSectionFeature: FC<NavigateSectionFeatureProps> = ({ activeTabKey }) => {
  const router = useRouter();

  return (
    <section className="bg-neutral-n0">
      <Container className="px-4 py-20 desktop:px-19 desktop:py-20">
        <Text variant="h4" className="text-left desktop:text-center">
          How Can a Care Navigator Help You?
        </Text>

        <div className="max-w-[936px] mx-auto space-y-10 desktop:space-y-[60px]">
          <div className="mt-10 grid grid-cols-3">
            {Object.keys(tabs).map((tabKey) => {
              const tab = tabs[tabKey as TabKey];
              return (
                <div
                  key={tabKey}
                  onClick={() => {
                    router.push(`/navigate/${tabKey}`, {
                      scroll: false,
                    });
                  }}
                  className="h-full flex flex-col"
                >
                  <div
                    className={cn(
                      "text-center py-3 cursor-pointer flex-1 inline-flex items-center justify-center",
                      tabKey === activeTabKey && "border-b-2 border-primary-p500 text-neutral-n800",
                      tabKey !== activeTabKey && "border-b-1 border-neutral-n400 text-neutral-n700",
                    )}
                  >
                    <Text as="span" variant="subheading" className="hidden desktop:inline-block">
                      {tab.label}
                    </Text>
                    <Text as="span" variant="body" className="inline-block desktop:hidden font-semibold">
                      {tab.labelShort}
                    </Text>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="space-y-[60px]">
            {tabs[activeTabKey].features?.map((feature, index) => {
              return (
                <CardFeature
                  key={feature.title}
                  imageOnRight={index % 2 === 1}
                  imageUrl={`${process.env.NEXT_PUBLIC_R2_BUCKET_URL}${feature.imagePath}`}
                  imageAlt={feature.imageAlt}
                  title={feature.title}
                  description={feature.description}
                />
              );
            })}
          </div>
        </div>
      </Container>

      <Container className="px-4 py-20 desktop:px-19 desktop:py-25">
        <Text variant="h4" className="text-left desktop:text-center">
          {tabs[activeTabKey].storylabel}
        </Text>

        <div className="mt-6 desktop:mt-10">
          <CarouselStories stories={tabs[activeTabKey].stories || []} />
        </div>
      </Container>
    </section>
  );
};

export default NavigateSectionFeature;
