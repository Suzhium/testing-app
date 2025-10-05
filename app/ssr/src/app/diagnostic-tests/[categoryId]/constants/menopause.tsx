import { Text } from "@/components/ui/text";
import { TTestAssessmentDetail, TTestAssessmentMenopause, TTestCategoryValues } from "@/types/diagnostic-tests";

export const TEST_ASSESSMENTS_MENOPAUSE: Record<TTestAssessmentMenopause, TTestAssessmentDetail> = {
  fsh: {
    name: "Follicle-Stimulating Hormone (FSH)",
    shortDescription: "Indicates ovarian function and egg reserve.",
    description:
      "Measures the level of a hormone involved in reproductive development and fertility. FSH stimulates the growth of follicles in the ovaries, preparing eggs for ovulation. Elevated FSH levels may indicate reduced ovarian function or issues with the ovaries or the pituitary gland, which produces FSH.",
  },
  lh: {
    name: "Luteinizing Hormone (LH)",
    shortDescription: "Plays a role in ovulation and menstrual cycle regulation.",
    description:
      "Measures LH levels to assess reproductive health. LH plays a key role in regulating the menstrual cycle and triggering ovulation. This test can help diagnose infertility, monitor ovulation, and assess hormonal changes related to menopause.",
  },
  e2: {
    name: "Estradiol (E2)",
    shortDescription: "Measures estrogen levels, important for reproductive health.",
    description:
      "Measures the level of estradiol — a key form of estrogen — in the blood. Helps to assess reproductive health, menstrual function, and hormone-related conditions across different life stages.",
  },
  glucose: {
    name: "Glucose",
    shortDescription: "Measures blood sugar levels, important for metabolic health.",
    description:
      "Measures blood sugar levels to assess metabolic health. High glucose levels can indicate insulin resistance or diabetes, which can impact overall health and fertility.",
  },
  hba1c: {
    name: "Glycated Hemoglobin (HbA1c)",
    shortDescription: "Indicates average blood sugar levels over the past 2-3 months.",
    description:
      "Measures average blood sugar levels over the past 2-3 months. High HbA1c levels can indicate diabetes or prediabetes, which can impact overall health and fertility.",
  },
  insluin: {
    name: "Insulin",
    shortDescription: "Measures insulin levels, important for metabolic health.",
    description:
      "Measures insulin levels to assess metabolic health. High insulin levels can indicate insulin resistance or diabetes, which can impact overall health and fertility.",
  },
  total_cholesterol: {
    name: "Total Cholesterol",
    shortDescription: "Measures overall cholesterol levels, important for heart health.",
    description:
      "Measures overall cholesterol levels to assess heart health. High cholesterol levels can increase the risk of heart disease and other health issues.",
  },
  hdl_ldl_cholesterol: {
    name: "HDL & LDL Cholesterol",
    shortDescription: "Measures good and bad cholesterol levels for heart health.",
    description:
      "Measures good (HDL) and bad (LDL) cholesterol levels to assess heart health. High LDL levels can increase the risk of heart disease, while high HDL levels are protective.",
  },
  cholesterol_hdl_ratio: {
    name: "Cholesterol/HDL Ratio",
    shortDescription: "Assesses heart disease risk by comparing total cholesterol to HDL levels.",
    description: "Assesses heart disease risk by comparing total cholesterol to HDL levels. A lower ratio indicates a lower risk of heart disease.",
  },
  triglycerides: {
    name: "Triglycerides",
    shortDescription: "Measures fat levels in the blood, important for heart health.",
    description:
      "Measures fat levels in the blood to assess heart health. High triglyceride levels can increase the risk of heart disease and other health issues.",
  },
  apolipoprotein_a1: {
    name: "Apolipoprotein A1",
    shortDescription: "Measures a protein that helps transport cholesterol in the blood.",
    description: "Measures a protein that helps transport cholesterol in the blood. Low levels can indicate an increased risk of heart disease.",
  },
  apolipoprotein_b: {
    name: "Apolipoprotein B",
    shortDescription: "Measures a protein that can indicate heart disease risk.",
    description:
      "Measures a protein that can indicate heart disease risk. High levels can increase the risk of heart disease and other health issues.",
  },
  c_reactive_protein: {
    name: "C-Reactive Protein (CRP)",
    shortDescription: "Measures inflammation levels in the body, important for overall health.",
    description:
      "Measures inflammation levels in the body to assess overall health. High CRP levels can indicate inflammation, which can impact fertility and overall health.",
  },
};

export const TEST_MENOPAUSE: TTestCategoryValues = {
  label: "Menopause",
  title: "Understand Perimenopause/ Menopause with Clarity and Confidence",
  subtitle: "Diagnostics Testing for Menopause, Hormonal & Metabolic Health",
  description:
    "Whether you're planning ahead, exploring treatment options, or trying to understand confusing symptoms, Zora Health's diagnostic tests give you real insights into your menopause, hormone levels, and overall health.",
  intro: {
    title: "Suspect you're in perimenopause or menopause?",
    subtitle: "Get clarity on what's happening — and know exactly what to do next.",
    description: "Zora Health's menopause diagnostics provide clear insights into your hormone levels, metabolic health, and long-term risk markers.",
    description2:
      "Whether you're planning ahead, exploring treatment options, or trying to make sense of your symptoms, we help you choose the right tests — so you can take meaningful action and feel supported at every stage.",
  },
  whyMatterItems: [
    { icon: "diamond", text: "Get clarity on your hormonal shifts during midlife" },
    { icon: "frame_inspect", text: "Identify potential hormone imbalances early" },
    { icon: "avg_time", text: "Know if it's time to explore treatment or lifestyle changes" },
    { icon: "bar_chart_4_bars", text: "Track progress if you're already in a menopause care plan" },
  ],
  followUpCta: {
    title: "Not Sure Which Test is Right for You?",
    description: "Chat with our Care Navigator for personalised guidance on choosing the right test.",
    ctaLabel: "Chat With Us",
    ctaLink: "/navigate",
  },
  tests: [
    {
      id: "basic-menopause",
      name: "Basic Perimenopause / Menopause Test",
      caption: "Ideal as a first step if you're noticing menstrual changes or approaching menopause.",
      imagePath: "/images/il-test-basic-menopause.webp",
      description: "This test measures key hormones to help you understand your menopausal stage.",
      descriptionLong: "This test measures key hormones to help you understand your menopausal stage and plan your next steps with confidence.",
      note: "*We recommend taking this test alongside the Advanced Menopause Test for a more complete understanding of your hormonal, bone, heart, and metabolic health.",
      prices: [
        {
          price: 8600,
          country: "Singapore",
          country_code: "sgp",
          currency: "sgd",
          non_cents: false,
          show_decimal: true,
          // biome-ignore lint/style/noNonNullAssertion:
          price_stripe_id: process.env.NEXT_PUBLIC_TEST_BASICMENOPAUSE_PRICEID!,
          // biome-ignore lint/style/noNonNullAssertion:
          product_stripe_id: process.env.NEXT_PUBLIC_TEST_BASICMENOPAUSE_PRODUCTID!,
          thousand_separator: ",",
        },
      ],
      target: "For women beginning to notice changes in their cycle or symptoms of menopause.",
      assessmentsGrouped: {
        for_her: {
          fsh: true,
          lh: true,
          e2: true,
          glucose: false,
          hba1c: false,
          insluin: false,
          total_cholesterol: false,
          hdl_ldl_cholesterol: false,
          cholesterol_hdl_ratio: false,
          triglycerides: false,
          apolipoprotein_a1: false,
          apolipoprotein_b: false,
          c_reactive_protein: false,
        },
        for_him: {},
      },
      assessmentDescription:
        "This test measures the three primary hormones involved in the menopausal transition — giving you clarity on where you are in your journey.",
      todo: "A simple blood draw. No fasting is required unless otherwise advised.",
      preparations: {
        for_her: [
          {
            side: "LEFT",
            imagePath: "/images/il-test-menopause-how-to-prepare-1.webp",
            question: "When is the best time to take the test?",
            answer: <Text variant="body">For optimal accuracy, this test is recommended on Day 3 of your menstrual cycle.</Text>,
          },
          {
            side: "RIGHT",
            imagePath: "/images/il-test-menopause-how-to-prepare-2.webp",
            question: "How do I prepare for the test?",
            answer: <Text variant="body">Wear comfortable clothing for the blood draw. There is no fasting required.</Text>,
          },
          {
            side: "LEFT",
            imagePath: "/images/il-test-menopause-how-to-prepare-3.webp",
            question: "What can I expect when going into the test?",
            answer: (
              <Text variant="body">
                You'll be asked to rest for 30 minutes at the lab before your blood draw to allow your hormone levels to stabilise.
              </Text>
            ),
          },
        ],
        for_him: [],
      },
      stories: [
        {
          description: "“I wasn't ready for HRT yet, but I wanted to understand my symptoms. This gave me a clear starting point.”",
          name: "Angela, 43",
          imagePath: "/images/avatar-test-angela.webp",
        },
        {
          description:
            "“It was easy to book and I got my results in a few days. The breakdown helped me understand where I was in the menopause stage.”",
          name: "Sofia, 48",
          imagePath: "/images/avatar-test-sofia.webp",
        },
        {
          description: "“I wanted to check my hormone levels before deciding on treatment. The process was quick, affordable, and gave me clarity.”",
          name: "Sandra, 46",
          imagePath: "/images/avatar-test-sandra.webp",
        },
      ],
      targets: {
        imagePath: "/images/il-test-menopause-basic.webp",
        points: [
          "Are starting to notice irregular periods or other symptoms of menopause",
          "Want to better understand where you are in the menopausal transition",
          "Prefer a quick, hormone-focused assessment before exploring further care",
        ],
      },
      followUpCta: {
        title: "Not Sure Which Test is Right for You?",
        description: "Chat with our Care Navigator for personalised guidance on choosing the right test.",
        ctaLabel: "Chat With Us",
        ctaLink: "/navigate",
      },
    },
    {
      id: "comprehensive-menopause",
      name: "Advanced Perimenopause / Menopause Test",
      caption: "Ideal if you're managing symptoms or planning long-term health before or after menopause.",
      imagePath: "/images/il-test-comprehensive-menopause.webp",
      description: "This test provides a full picture by assessing hormone, heart, bone, and metabolic health — all in one screening",
      descriptionLong:
        "This comprehensive screen offers a full view of your hormonal, bone, heart, and metabolic health — assessing your risk for diabetes, heart disease, and osteoporosis. You'll gain a clear understanding of your overall health, so you can take proactive, informed steps toward prevention and long-term care.",
      note: "*We recommend taking this test alongside the Basic Menopause Test for a more complete understanding of your hormonal and overall health.",
      prices: [
        {
          price: 23600,
          country: "Singapore",
          country_code: "sgp",
          currency: "sgd",
          non_cents: false,
          show_decimal: true,
          // biome-ignore lint/style/noNonNullAssertion:
          price_stripe_id: process.env.NEXT_PUBLIC_TEST_COMPREHENSIVEMENOPAUSE_PRICEID!, // TODO Update this with the actual Stripe price ID
          // biome-ignore lint/style/noNonNullAssertion:
          product_stripe_id: process.env.NEXT_PUBLIC_TEST_COMPREHENSIVEMENOPAUSE_PRODUCTID!, // TODO Update this with the actual Stripe product ID
          thousand_separator: ",",
        },
      ],
      target: "For women who want to understand the broader health impacts of menopause and plan ahead for long-term well-being.",
      assessmentsGrouped: {
        for_her: {
          fsh: true,
          lh: true,
          e2: true,
          glucose: true,
          hba1c: true,
          insluin: true,
          total_cholesterol: true,
          hdl_ldl_cholesterol: true,
          cholesterol_hdl_ratio: true,
          triglycerides: true,
          apolipoprotein_a1: true,
          apolipoprotein_b: true,
          c_reactive_protein: true,
        },
        for_him: {},
      },
      todo: "A simple blood draw. No fasting is required unless otherwise advised.",
      preparations: {
        for_her: [
          {
            side: "LEFT",
            imagePath: "/images/il-test-menopause-how-to-prepare-4.webp",
            question: "When is the best time to take the test?",
            answer: <Text variant="body">You can take this test on any day of your menstrual cycle.</Text>,
          },
          {
            side: "RIGHT",
            imagePath: "/images/il-test-menopause-how-to-prepare-5.webp",
            question: "How do I prepare for the test?",
            answer: (
              <Text as="ol" className="pl-5 space-y-2 list-decimal list-outside">
                <li>Please fast for 8-12 hours before your appointment (plain water is allowed).</li>
                <li>Wear comfortable clothing for your blood draw.</li>
              </Text>
            ),
          },
        ],
        for_him: [],
      },

      // TODO Might need to update later
      stories: [
        {
          description:
            '"I wanted to check my fertility before deciding on egg freezing. This test was affordable, quick, and gave me answers I needed."',
          name: "Samantha, 44",
          imagePath: "/images/avatar-test-samantha.webp",
        },
        {
          description: '"I appreciated how easy the process was. I got my results in a few days and the specialist explained everything clearly."',
          name: "Siew Ching, 45",
          imagePath: "/images/avatar-test-siew-ching.webp",
        },
        {
          description: '"I wasn\'t ready for IVF yet, but I wanted to understand my fertility. This was the perfect first step."',
          name: "Helen, 53",
          imagePath: "/images/avatar-test-helen.webp",
        },
      ],

      targets: {
        imagePath: "/images/il-test-menopause-advanced.webp",
        points: [
          "Are navigating perimenopause or postmenopause symptoms",
          "Want a deeper understanding of your hormone, heart, or metabolic health",
          "Prefer a more detailed and personalised assessment beyond the basic test",
        ],
      },
      followUpCta: {
        title: "Not Sure Which Test is Right for You?",
        description: "Chat with our Care Navigator for personalised guidance on choosing the right test.",
        ctaLabel: "Chat With Us",
        ctaLink: "/navigate",
      },
    },
  ],
};
