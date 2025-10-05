export const product = {
  id: "9307161395509",
  title: "Her Basic Fertility Test",
  description:
    "Her Basic Fertility Test goes beyond a simple routine checkup to enlighten you on the state of your reproductive well-being. In-depth assessment of your ovarian reserve Detects potential uterine or ovarian abnormalities for a holistic evaluation Includes an ultrasound scan to identify fertility issues like ovarian cysts and endometriosis Make time for an in-clinic visit to gain invaluable insights about your reproductive health and fertility levels. Features AMH Blood Test: Discover precise insights about your ovarian reserve to better understand your fertility status. Pelvic Ultrasound: A non-invasive diagnostic test to examine your ovaries and uterus, accurately detecting any abnormalities. Expert Consultation: Receive personalized guidance from our Fertility Specialist that’s tailored to address your unique health goals. How to use Step 1: Pre-Appointment Preparation Upon purchase, you will receive appointment scheduling details and be prompted to fill out a short questionnaire. Step 2: Initial Clinic Visit Attend your scheduled AMH blood test appointment for a detailed assessment. Step 3: Analysis and Assessment After the blood test, our experts will analyze your results to gain comprehensive insights of your ovarian reserve. Step 4: Ultrasound Appointment Within 2-3 days, return to the clinic for a pelvic ultrasound to undergo thorough examination of your reproductive organs. Step 5: Consultation with Fertility Specialist Meet with our Fertility Specialist for a detailed review of your results. Receive expert recommendations and a tailored treatment plan (if needed) for a personalized fertility roadmap. Benefits Comprehensive Understanding: Gain profound insights into your fertility potential and overall reproductive health status. Early Detection & Proactive Management: Identify potential fertility concerns early on, enabling proactive measures and optimized treatment plans. Personalized Guidance: Receive tailored support and expert advice from your dedicated Fertility Specialist, addressing your individual needs and aspirations. Convenience and Flexibility: Schedule appointments conveniently, with weekend availability to suit your busy lifestyle. Holistic Approach: A seamless blend of advanced diagnostics and expert consultation for a thorough assessment. Feel Empowered: Take charge of your fertility journey with confidence, armed with knowledge and support from Zora Health's experienced professionals. Disclaimer: A registration fee of S$25 applies during your first clinical visit for the blood test appointment. Any additional investigations (such as medical tests and procedures) and medication orders required during your visit(s) would be subject to additional charges as per the clinic’s prevailing rates. Please note that the duration of your review appointment, including the waiting time to see the doctor, consultation, and discharge by the nurses, may vary and is estimated to take approximately 2-3 hours. It is important to note that your appointments with the doctors may vary in timing or be rescheduled at the discretion of the clinic as the doctors are obstetricians and gynecologists who might have to attend to last-minute emergency deliveries or surgeries. We sincerely apologize for any inconvenience caused in advance during such occurrences.",
  descriptionHtml:
    '<span data-mce-fragment="1">Her Basic Fertility Test goes beyond a simple routine checkup to enlighten you on the state of your reproductive well-being.</span><ul data-mce-fragment="1"><li class="listType">In-depth assessment of your ovarian reserve<br></li><li class="listType">Detects potential uterine or ovarian abnormalities for a holistic evaluation</li><li class="listType">Includes an ultrasound scan to identify fertility issues like ovarian cysts and endometriosis</li></ul><span>Make time for an in-clinic visit to gain invaluable insights about your reproductive health and fertility levels. </span>',
  priceRange: {
    minVariantPrice: {
      amount: {
        original_price: "220",
        discounted_price: "198",
        discount: "10",
      },
      currencyCode: "SGD",
    },
  },
  images: {
    edges: [
      {
        node: {
          originalSrc: "https://cdn.shopify.com/s/files/1/0868/9152/8501/files/HerBasicFertilityTest.png?v=1723091157",
        },
      },
    ],
  },
  variants: {
    edges: [
      {
        node: {
          id: "gid://shopify/ProductVariant/48638005313845",
          title: "Default Title",
          priceV2: {
            amount: {
              original_price: "198",
              discounted_price: "220",
              discount: "10",
            },
            currencyCode: "SGD",
          },
        },
      },
    ],
  },
  lifeStage: "Family Planning & Fertility",
  productType: "Clinical Tests",
  fields: [
    {
      title: "What's included",
      content:
        "<ul><li>AMH Blood Test: Discover precise insights about your ovarian reserve to better understand your fertility status.</li><li>Pelvic Ultrasound: A non-invasive diagnostic test to examine your ovaries and uterus, accurately detecting any abnormalities.</li><li>Expert Consultation: Receive personalized guidance from our Fertility Specialist that’s tailored to address your unique health goals.</li></ul>",
    },
    {
      title: "Procedure",
      content:
        "<ul><li>AMH Blood Test: Discover precise insights about your ovarian reserve to better understand your fertility status.</li><li>Pelvic Ultrasound: A non-invasive diagnostic test to examine your ovaries and uterus, accurately detecting any abnormalities.</li><li>Expert Consultation: Receive personalized guidance from our Fertility Specialist that’s tailored to address your unique health goals.</li></ul>",
    },
    {
      title: "Benefits",
      content:
        "<ul><li>AMH Blood Test: Discover precise insights about your ovarian reserve to better understand your fertility status.</li><li>Pelvic Ultrasound: A non-invasive diagnostic test to examine your ovaries and uterus, accurately detecting any abnormalities.</li><li>Expert Consultation: Receive personalized guidance from our Fertility Specialist that’s tailored to address your unique health goals.</li></ul>",
    },
    {
      title: "Things to note",
      content:
        "<ul><li>AMH Blood Test: Discover precise insights about your ovarian reserve to better understand your fertility status.</li><li>Pelvic Ultrasound: A non-invasive diagnostic test to examine your ovaries and uterus, accurately detecting any abnormalities.</li><li>Expert Consultation: Receive personalized guidance from our Fertility Specialist that’s tailored to address your unique health goals.</li></ul>",
    },
  ],
};

export interface Product {
  id: string;
  title: string;
  description: string;
  descriptionHtml: string;
  priceRange: {
    minVariantPrice: {
      amount: {
        original_price: string;
        discounted_price: string;
        discount: string;
      };
      currencyCode: string;
    };
  };
  images: {
    edges: {
      node: {
        originalSrc: string;
      };
    }[];
  };
  variants: {
    edges: {
      node: {
        id: string;
        title: string;
        priceV2: {
          amount: {
            original_price: string;
            discounted_price: string;
            discount: string;
          };
          currencyCode: string;
        };
      };
    }[];
  };
  lifeStage: string;
  productType: string;
  fields: {
    title: string;
    content: string;
  }[];
}
