import { TEST_FERTILITY } from "@/app/diagnostic-tests/[categoryId]/constants/fertility";
import { TEST_MENOPAUSE } from "@/app/diagnostic-tests/[categoryId]/constants/menopause";
import { Text } from "@/components/ui/text";
import { TTest } from "@/types/diagnostic-tests";

export const HIGHLIGHT_SLUGS = {
  EGG_FREEZING: "egg-freezing",
  IVF: "ivf",
  MENOPAUSE: "menopause",
} as const;

export type THighlightSlug = (typeof HIGHLIGHT_SLUGS)[keyof typeof HIGHLIGHT_SLUGS];
export type THighlightItem = {
  name: string;
  seo: {
    title: string;
    description: string;
  };
  title: React.ReactNode;
  subtitle: string;
  description: React.ReactNode;
  learn: {
    title: string;
    subtitle: string;
    description: React.ReactNode;
    imagePath: string;
    buttonText: string;
    buttonLink: string;
  };
  navigate: {
    title: string;
    subtitle: string;
    description: React.ReactNode;
    imagePath: string;
    buttonText: string;
    buttonLink: string;
  };
  test: {
    title: string;
    subtitle: string;
    description: React.ReactNode;
    tests: Array<TTest>;
  };
};

export const HIGHLIGHTS: Record<THighlightSlug, THighlightItem> = {
  "egg-freezing": {
    name: "Egg Freezing",
    seo: {
      title: "All You Need to Navigate Egg Freezing - So You Feel Informed, Supported, and In Control",
      description:
        "Understand your options. Get expert support. Make confident decisions. Whether you're just starting to explore egg freezing or ready to decide, Zora provides the clarity, support, and tools you need to move forward on your terms.",
    },
    title: (
      <span>
        All You Need to Navigate Egg Freezing — So You <span className="text-primary-p500">Feel Informed, Supported, and In Control</span>
      </span>
    ),
    subtitle: "Egg freezing is a personal decision, but you shouldn't have to figure it out alone.",
    description: (
      <>
        <Text className="text-balance">Understand your options. Get expert support. Make confident decisions.</Text>
        <Text className="text-balance">
          Whether you're just starting to explore egg freezing or ready to decide, Zora provides the clarity, support, and tools you need to move
          forward on your terms.
        </Text>
      </>
    ),
    learn: {
      title: "Learn About Egg Freezing",
      subtitle: "Understand Your Body. Plan With Confidence.",
      description: (
        <>
          <Text className="text-balance">
            Access expert-led, easy-to-follow courses that explain how egg freezing works, what to expect, and how to evaluate if it's right for you.
          </Text>
          <Text className="text-balance">
            Learn about timelines, procedures, success rates, and long-term implications — so you can make informed decisions without confusion or
            overwhelm.
          </Text>
        </>
      ),
      imagePath: "/images/il-highlight-course-egg-freezing.webp",
      buttonText: "View Course",
      buttonLink: "/learn/courses/egg-freezing",
    },
    navigate: {
      title: "Navigate Egg Freezing",
      subtitle: "Personalised Guidance, Every Step of the Way.",
      description: (
        <>
          <Text className="text-balance">
            Our Care Navigators provide 1:1 support tailored to your situation — from comparing clinics and understanding costs to deciding between
            local or overseas options.
          </Text>
          <Text className="text-balance">
            You'll walk away feeling supported through your journey's emotional, logistical, and decision-making aspects.
          </Text>
        </>
      ),
      imagePath: "/images/il-highlight-navigate.webp",
      buttonText: "Learn More",
      buttonLink: "/navigate/egg-freezing",
    },
    test: {
      title: "Egg Freezing Starts with the Right Test",
      subtitle: "Get the Answers You Need to Act With Clarity.",
      description: (
        <>
          <Text className="text-balance">
            We help you select and understand the right fertility tests to assess your ovarian reserve and fertility timeline, including AMH, FSH, LH,
            and more. With clear explanations and next-step recommendations, you'll turn data into action — no more guessing or fragmented advice.
          </Text>
        </>
      ),
      tests: TEST_FERTILITY.tests,
    },
  },
  ivf: {
    name: "IVF",
    seo: {
      title: "All You Need to Navigate IVF - With Clarity, Confidence, and Expert Support",
      description:
        "Understand the process. Get personalised support. Make confident decisions with clarity. Whether you're just starting to explore IVF or preparing for treatment, Zora provides the education, guidance, and tools to move forward on your terms.",
    },
    title: (
      <span>
        All You Need to Navigate IVF — <span className="text-primary-p500">With Clarity, Confidence, and Expert Support</span>
      </span>
    ),
    subtitle: "IVF can be overwhelming — but it doesn't have to be confusing.",
    description: (
      <>
        <Text className="text-balance">Understand the process. Get personalised support. Make confident decisions with clarity.</Text>
        <Text className="text-balance">
          Whether you're just starting to explore IVF or preparing for treatment, Zora provides the education, guidance, and tools to move forward on
          your terms.
        </Text>
      </>
    ),
    learn: {
      title: "Learn about IVF",
      subtitle: "Know What to Expect. Understand Every Step.",
      description: (
        <>
          <Text className="text-balance">
            Our expert-verified courses break down IVF in clear, accessible language, covering procedures, timelines, success rates, medications, and
            what's right for different fertility profiles.
          </Text>
          <Text className="text-balance">Gain the knowledge you need to feel informed, empowered, and ready to engage in your care confidently.</Text>
        </>
      ),
      imagePath: "/images/il-highlight-course-ivf.webp",
      buttonText: "View Course",
      buttonLink: "/learn/courses/ivf",
    },
    navigate: {
      title: "Navigate IVF",
      subtitle: "1:1 Support to Help You Plan and Decide.",
      description: (
        <>
          <Text className="text-balance">
            Work with a dedicated Care Navigator to map out your IVF journey — from choosing between local and overseas clinics to understanding your
            insurance, pricing, and protocols.
          </Text>
          <Text className="text-balance">We help you compare options and create a plan that aligns with your goals, budget, and timeline.</Text>
        </>
      ),
      imagePath: "/images/il-highlight-navigate.webp",
      buttonText: "Learn More",
      buttonLink: "/navigate/ivf",
    },
    test: {
      title: "IVF Starts with the Right Test",
      subtitle: "Get Clarity on Where You Stand.",
      description: (
        <>
          <Text className="text-balance">
            Get the right fertility and hormone tests — including AMH, FSH, LH, and thyroid panels — and help you understand what the results mean for
            your IVF path. Clear, actionable insight to inform your treatment decisions.
          </Text>
        </>
      ),
      tests: TEST_FERTILITY.tests,
    },
  },
  menopause: {
    name: "Menopause",
    seo: {
      title: "All You Need to Navigate Menopause - And Feel Informed, Supported, and in Control",
      description:
        "Feel equipped, informed, and in control as your body changes. Zora helps you understand what's happening, explore your options, and take action — with the support you deserve.",
    },
    title: (
      <span>
        All You Need to Navigate Menopause — <span className="text-primary-p500">And Feel Informed, Supported, and in Control</span>
      </span>
    ),
    subtitle: "Menopause isn't just a phase — it's a significant life shift. And a beautiful new beginning. ",
    description: (
      <>
        <Text className="text-balance">
          Feel equipped, informed, and in control as your body changes. Zora helps you understand what's happening, explore your options, and take
          action — with the support you deserve.
        </Text>
      </>
    ),
    learn: {
      title: "Learn about Menopause",
      subtitle: "Understand the Transition, Not Just the Symptoms",
      description: (
        <>
          <Text className="text-balance">
            Our expert-led courses break down perimenopause and menopause into clear, digestible modules — from hormonal shifts and symptoms to HRT,
            lifestyle support, and long-term health impacts.
          </Text>
          <Text className="text-balance">No guesswork, no overwhelm — just evidence-based insights you can use.</Text>
        </>
      ),
      imagePath: "/images/il-highlight-course-menopause.webp",
      buttonText: "View Course",
      buttonLink: "/learn/courses/menopause",
    },
    navigate: {
      title: "Navigate Menopause",
      subtitle: "1:1 Support to Guide Your Menopause Journey",
      description: (
        <>
          <Text className="text-balance">Connect with a Care Navigator for personalised guidance based on your symptoms, concerns, and goals.</Text>
          <Text className="text-balance">
            Whether you're considering treatment options, unsure if what you're feeling is “normal,” or simply looking for clarity, we help you make
            sense of it all — and take the next step with confidence.
          </Text>
        </>
      ),
      imagePath: "/images/il-highlight-navigate.webp",
      buttonText: "Learn More",
      buttonLink: "/navigate/menopause",
    },
    test: {
      title: "Menopause Starts with the Right Test",
      subtitle: "Know What's Happening in Your Body — and Why",
      description:
        "We help you identify the right hormone and health tests to understand where you are in the menopause transition. From estrogen and FSH levels to thyroid and bone health markers, we guide you through the process and explain what it means, so you can act with clarity, not confusion.",
      tests: TEST_MENOPAUSE.tests,
    },
  },
};

export const WHY_ZORA = [
  {
    icon: "flowsheet",
    title: "Actionable Next Steps",
    description: "Know exactly what to do next, with tools, frameworks, and expert guidance at your fingertips.",
  },
  {
    icon: "volunteer_activism",
    title: "Care You Can Count On",
    description: "You're not alone in this. We're here to support you, not just inform you.",
  },
  {
    icon: "acute",
    title: "Save Time and Reduce Stress",
    description: "No more endless research or decision paralysis. Get everything you need in one place.",
  },
  {
    icon: "diamond",
    title: "Clarity and Confidence",
    description: "Feel grounded in real data, science-backed education, and personalised insights tailored to you.",
  },
];
