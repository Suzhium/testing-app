import { Text } from "@/components/ui/text";
import { TTestAssessmentDetail, TTestAssessmentFertility, TTestCategoryValues } from "@/types/diagnostic-tests";

export const TEST_ASSESSMENTS_FERTILITY: Record<TTestAssessmentFertility, TTestAssessmentDetail> = {
  amh: {
    name: "Anti-Müllerian Hormone (AMH)",
    shortDescription: "Helps estimate your egg reserve and assess ovarian function.",
    description:
      "A key indicator of ovarian reserve to help you understand how many eggs you have left. Provides an estimate of your fertility potential and can indicate how you might respond to fertility treatments like egg freezing and IVF. This test is commonly used by women considering egg freezing or planning for pregnancy.",
  },
  tsh_t4: {
    name: "Thyroid Stimulating Hormone (TSH) & Free T4 (FT4)",
    shortDescription:
      "Evaluates thyroid function, which can impact ovulation, menstrual regularity, and overall fertility. Thyroid imbalances are a common but manageable factor in fertility health.",
    description:
      "Evaluates thyroid function, which can impact ovulation, menstrual regularity, and overall fertility. Thyroid imbalances are a common but manageable factor in fertility health.",
  },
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
  prolactin: {
    name: "Prolactin",
    shortDescription: "High levels can interfere with ovulation and fertility.",
    description:
      "Measures the level of prolactin, a hormone produced by the pituitary gland that supports breast development and milk production. Commonly used to evaluate conditions like infertility, irregular menstrual cycles, and prolactinomas caused by abnormal hormone levels.",
  },
  testosterone: {
    name: "Testosterone",
    shortDescription: "Assesses androgen levels, which can affect fertility and overall health.",
    description:
      "Determine if symptoms are related to abnormal hormone levels. Commonly used to investigate irregular periods, infertility, excess facial or body hair, and other signs of high androgen. Supports the diagnosis of conditions like Polycystic ovary syndrome (PCOS).",
  },
  semen_analysis: {
    name: "Semen Analysis",
    shortDescription: "Evaluates sperm health, including count, motility, and morphology.",
    description:
      "A semen analysis evaluates sperm health to assess male fertility. It measures key factors like sperm count, motility (movement), and morphology (shape) to determine whether sperm quality may impact the ability to conceive.",
  },
};

export const TEST_FERTILITY: TTestCategoryValues = {
  label: "Fertility",
  title: "Understand Your Fertility with Clarity and Confidence",
  subtitle: "Diagnostics Testing for Fertility & Menopause",
  description:
    "Whether you're planning ahead, exploring treatment options, or trying to understand confusing symptoms, Zora Health's diagnostic tests give you real insights into your fertility, hormone levels,  and overall health.",
  intro: {
    title: "Trying to understand your fertility?",
    subtitle: "Get clarity on your hormone levels, cycle, and reproductive health",
    description: "Zora's fertility diagnostics give you clarity on your hormone levels, ovarian reserve, and overall reproductive health.",
    description2:
      "Whether you're planning to conceive, considering egg freezing, or trying to understand your cycle, we help you choose the right tests — so you can make informed decisions and move forward with confidence.",
  },
  whyMatterItems: [
    { icon: "diamond", text: "Get clarity on your reproductive health timeline" },
    { icon: "frame_inspect", text: "Identify potential hormone imbalances early" },
    { icon: "avg_time", text: "Know if it's time to freeze eggs, consider IVF, or explore menopause support" },
    { icon: "bar_chart_4_bars", text: "Understand symptoms and take action for long-term health." },
  ],
  followUpCta: {
    title: "Not Sure Which Test is Right for You?",
    description: "Chat with our Care Navigator for personalised guidance on choosing the right test.",
    ctaLabel: "Chat With Us",
    ctaLink: "/navigate",
  },
  tests: [
    {
      id: "basic-fertility",
      name: "Basic Fertility Test",
      imagePath: "/images/il-test-basic-fertility.webp",
      description:
        "A simple starting point if you're curious about your fertility or exploring egg freezing. Checks your egg reserve to help you plan ahead.",
      descriptionLong:
        "A simple starting point if you're curious about your fertility or exploring egg freezing. Checks your egg reserve to help you plan ahead.",
      prices: [
        {
          price: 11800,
          country: "Singapore",
          country_code: "sgp",
          currency: "sgd",
          non_cents: false,
          show_decimal: true,
          // biome-ignore lint/style/noNonNullAssertion:
          price_stripe_id: process.env.NEXT_PUBLIC_TEST_BASICFERTILITY_PRICEID!,
          // biome-ignore lint/style/noNonNullAssertion:
          product_stripe_id: process.env.NEXT_PUBLIC_TEST_BASICFERTILITY_PRODUCTID!,
          thousand_separator: ",",
        },
      ],
      target: "For individuals who are curious about their fertility or exploring egg freezing",
      assessmentsGrouped: {
        for_her: { amh: true, tsh_t4: false, fsh: false, lh: false, e2: false, prolactin: false, testosterone: false },
        for_him: { semen_analysis: false },
      },
      todo: "Blood draw",
      preparations: {
        for_her: [
          {
            side: "LEFT",
            imagePath: "/images/il-test-fertility-how-to-prepare-1.webp",
            question: "When is the best time to take the test?",
            answer: <Text variant="body">Schedule your test during Day 2-5 of your menstrual cycle.</Text>,
          },
          {
            side: "RIGHT",
            imagePath: "/images/il-test-fertility-how-to-prepare-2.webp",
            question: "How do I prepare for the test?",
            answer: <Text variant="body">Wear comfortable clothing for the blood draw. No fasting required.</Text>,
          },
          {
            side: "LEFT",
            imagePath: "/images/il-test-fertility-how-to-prepare-3.webp",
            question: "What can I expect when going into the test?",
            answer: <Text variant="body">You will rest for 30 minutes at the lab before your blood draw to stabilise hormone levels.</Text>,
          },
        ],
        for_him: [],
      },
      stories: [
        {
          description:
            '"I wanted to check my fertility before deciding on egg freezing. This test was affordable, quick, and gave me answers I needed."',
          name: "Pearl, 34",
          imagePath: "/images/avatar-test-pearl.webp",
        },
        {
          description: '"I appreciated how easy the process was. I got my results in a few days and the specialist explained everything clearly."',
          name: "Adeline, 28",
          imagePath: "/images/avatar-test-adeline.webp",
        },
        {
          description: '"I wasn\'t ready for IVF yet, but I wanted to understand my fertility. This was the perfect first step."',
          name: "Gayatri, 31",
          imagePath: "/images/avatar-test-gayatri.webp",
        },
      ],
      targets: {
        imagePath: "/images/il-test-fertility-basic.webp",
        points: [
          "You're exploring egg freezing and want to check your ovarian reserve.",
          "You want a clearer understanding of your fertility health.",
          "You prefer a low-commitment assessment to get started.",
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
      id: "comprehensive-fertility",
      name: "Comprehensive Fertility Test",
      imagePath: "/images/il-test-comprehensive-fertility.webp",
      description:
        "Assess your fertility potential by measuring key hormones that impact ovulation, cycle regularity, and overall reproductive health.",
      descriptionLong: (
        <>
          For women who want a deeper understanding of their fertility and hormone health.
          <br />
          <br />
          This test is ideal if you're considering egg freezing, trying to conceive, preparing for IVF, or looking to assess the hormones that
          influence ovulation, cycle regularity, and overall reproductive function.
        </>
      ),
      prices: [
        {
          price: 18500,
          country: "Singapore",
          country_code: "sgp",
          currency: "sgd",
          non_cents: false,
          show_decimal: true,
          // biome-ignore lint/style/noNonNullAssertion:
          price_stripe_id: process.env.NEXT_PUBLIC_TEST_COMPREHENSIVEFERTILITY_PRICEID!,
          // biome-ignore lint/style/noNonNullAssertion:
          product_stripe_id: process.env.NEXT_PUBLIC_TEST_COMPREHENSIVEFERTILITY_PRODUCTID!,
          thousand_separator: ",",
        },
      ],
      target: "For individuals who want a clear understanding of their fertility and hormone health.",
      assessmentsGrouped: {
        for_her: { amh: true, tsh_t4: true, fsh: true, lh: true, e2: true, prolactin: true, testosterone: true },
        for_him: { semen_analysis: false },
      },
      todo: "Blood draw",
      preparations: {
        for_her: [
          {
            side: "LEFT",
            imagePath: "/images/il-test-fertility-how-to-prepare-1.webp",
            question: "When is the best time to take the test?",
            answer: <Text variant="body">Schedule your test during Day 2-5 of your menstrual cycle.</Text>,
          },
          {
            side: "RIGHT",
            imagePath: "/images/il-test-fertility-how-to-prepare-2.webp",
            question: "How do I prepare for the test?",
            answer: <Text variant="body">Wear comfortable clothing for the blood draw. No fasting required.</Text>,
          },
          {
            side: "LEFT",
            imagePath: "/images/il-test-fertility-how-to-prepare-3.webp",
            question: "What can I expect when going into the test?",
            answer: <Text variant="body">You will rest for 30 minutes at the lab before your blood draw to stabilise hormone levels.</Text>,
          },
        ],
        for_him: [],
      },

      // TODO Change stories to real ones, currently it's exactly the same as the basic fertility test
      stories: [
        {
          description:
            '"The whole process was stress-free. I booked it online, went in for the test, and got a detailed breakdown of my hormone levels. Super helpful."',
          name: "Lijun, 37",
          imagePath: "/images/avatar-test-lijun.webp",
        },
        {
          description:
            '"I was nervous about doing a fertility test, but this felt so safe and supportive. Everything was explained in a way I could understand."',
          name: "Kelly, 40",
          imagePath: "/images/avatar-test-kelly.webp",
        },
        {
          description: '"It felt good to take control of my fertility instead of just guessing. The results helped me make informed decisions."',
          name: "Samira, 33",
          imagePath: "/images/avatar-test-samira.webp",
        },
      ],
      targets: {
        imagePath: "/images/il-test-fertility-comprehensive.webp",
        points: [
          "Want a clearer understanding of your hormone health",
          "Are actively trying to conceive or preparing for egg freezing or IVF",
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
    {
      id: "couple-fertility",
      name: "Couple Fertility Test",
      imagePath: "/images/il-test-couple-fertility.webp",
      description:
        "Perfect for couples trying to conceive or planning IVF together. Includes egg reserve, hormone, and thyroid testing for her, plus a semen analysis for him.",
      descriptionLong: (
        <>
          Perfect for couples trying to conceive or planning for IVF.
          <br />
          <br />
          Includes hormone, egg reserve, and thyroid testing for her, plus a semen analysis for him — to help you understand each partner's fertility
          health and make informed next steps together.
        </>
      ),
      prices: [
        {
          price: 4900,
          country: "Singapore",
          country_code: "sgp",
          currency: "sgd",
          non_cents: false,
          show_decimal: true,
          // biome-ignore lint/style/noNonNullAssertion:
          price_stripe_id: process.env.NEXT_PUBLIC_TEST_COUPLEFERTILITY_PRICEID!,
          // biome-ignore lint/style/noNonNullAssertion:
          product_stripe_id: process.env.NEXT_PUBLIC_TEST_COUPLEFERTILITY_PRODUCTID!,
          thousand_separator: ",",
        },
      ],
      target: "For couples who are trying to conceive or planning for IVF together",
      assessmentsGrouped: {
        for_her: { amh: true, tsh_t4: true, fsh: true, lh: true, e2: true, prolactin: true, testosterone: true },
        for_him: { semen_analysis: true },
      },
      todo: "Blood draw (for her) + semen sample (for him)",
      preparations: {
        for_her: [
          {
            side: "LEFT",
            imagePath: "/images/il-test-fertility-how-to-prepare-1.webp",
            question: "When is the best time to take the test?",
            answer: <Text variant="body">Schedule your test during Day 2-5 of your menstrual cycle.</Text>,
          },
          {
            side: "RIGHT",
            imagePath: "/images/il-test-fertility-how-to-prepare-2.webp",
            question: "How do I prepare for the test?",
            answer: <Text variant="body">Wear comfortable clothing for the blood draw. No fasting required.</Text>,
          },
          {
            side: "LEFT",
            imagePath: "/images/il-test-fertility-how-to-prepare-3.webp",
            question: "What can I expect when going into the test?",
            answer: <Text variant="body">You will rest for 30 minutes at the lab before your blood draw to stabilise hormone levels.</Text>,
          },
        ],
        for_him: [
          {
            side: "CENTER",
            imagePath: "/images/il-test-fertility-how-to-prepare-4.webp",
            question: "How do I prepare for the test?",
            answer: (
              <Text as="ol" className="pl-5 space-y-2 list-decimal list-outside">
                <li>Ejaculate once 3-4 days before your test, then abstain until sample collection day.</li>
                <li>Avoid alcohol — and caffeine, if possible — for 2-5 days before the test.</li>
                <li>Collect the sample in a sterile container provided by the lab.</li>
                <li>Ensure the sample is delivered to the lab within 1 hour of collection for accurate results.</li>
              </Text>
            ),
          },
        ],
      },
      stories: [
        {
          description:
            '"We weren\'t sure where to start, but this test gave us clarity on both sides. The report helped us understand what was going on and what to do next — together."',
          name: "William, 45 & Priscilla ,43",
          imagePath: "/images/avatar-test-william-priscilla.webp",
        },
        {
          description:
            '"We were preparing for IVF and wanted to be thorough. This test gave us a full picture of our fertility health — the results were fast, and everything was clearly explained."',
          name: "Aisyah, 28 & Riza ,30",
          imagePath: "/images/avatar-test-aisyah-riza.webp",
        },
        {
          description:
            '"Doing the test as a couple saved us a lot of time and stress. It was helpful to look at both of our results side by side, and the guidance we received was incredibly reassuring."',
          name: "Dwayne, 41 & Kelsey, 37",
          imagePath: "/images/avatar-test-dwayne-kelsey.webp",
        },
      ],
      targets: {
        imagePath: "/images/il-test-fertility-couple.webp",
        points: [
          "Are trying to conceive together or planning for IVF ",
          "Want to assess both partners' fertility health",
          "Prefer to better understand your chances and next steps as a couple",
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
