export interface ProductList {
  id: string;
  title: string;
  description: string;
  descriptionHtml: string;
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
  tags: string[];
  productType: string;
  images: { edges: { node: { originalSrc: string } }[] };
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
}

export const mock_products: ProductList[] = [
  {
    id: "9307161395509",
    title: "Her Basic Fertility Test",
    description:
      "Her Basic Fertility Test goes beyond a simple routine checkup to enlighten you on the state of your reproductive well-being. In-depth assessment of your ovarian reserve Detects potential uterine or ovarian abnormalities for a holistic evaluation Includes an ultrasound scan to identify fertility issues like ovarian cysts and endometriosis Make time for an in-clinic visit to gain invaluable insights about your reproductive health and fertility levels. Features AMH Blood Test: Discover precise insights about your ovarian reserve to better understand your fertility status. Pelvic Ultrasound: A non-invasive diagnostic test to examine your ovaries and uterus, accurately detecting any abnormalities. Expert Consultation: Receive personalized guidance from our Fertility Specialist that’s tailored to address your unique health goals. How to use Step 1: Pre-Appointment Preparation Upon purchase, you will receive appointment scheduling details and be prompted to fill out a short questionnaire. Step 2: Initial Clinic Visit Attend your scheduled AMH blood test appointment for a detailed assessment. Step 3: Analysis and Assessment After the blood test, our experts will analyze your results to gain comprehensive insights of your ovarian reserve. Step 4: Ultrasound Appointment Within 2-3 days, return to the clinic for a pelvic ultrasound to undergo thorough examination of your reproductive organs. Step 5: Consultation with Fertility Specialist Meet with our Fertility Specialist for a detailed review of your results. Receive expert recommendations and a tailored treatment plan (if needed) for a personalized fertility roadmap. Benefits Comprehensive Understanding: Gain profound insights into your fertility potential and overall reproductive health status. Early Detection & Proactive Management: Identify potential fertility concerns early on, enabling proactive measures and optimized treatment plans. Personalized Guidance: Receive tailored support and expert advice from your dedicated Fertility Specialist, addressing your individual needs and aspirations. Convenience and Flexibility: Schedule appointments conveniently, with weekend availability to suit your busy lifestyle. Holistic Approach: A seamless blend of advanced diagnostics and expert consultation for a thorough assessment. Feel Empowered: Take charge of your fertility journey with confidence, armed with knowledge and support from Zora Health's experienced professionals. Disclaimer: A registration fee of S$25 applies during your first clinical visit for the blood test appointment. Any additional investigations (such as medical tests and procedures) and medication orders required during your visit(s) would be subject to additional charges as per the clinic’s prevailing rates. Please note that the duration of your review appointment, including the waiting time to see the doctor, consultation, and discharge by the nurses, may vary and is estimated to take approximately 2-3 hours. It is important to note that your appointments with the doctors may vary in timing or be rescheduled at the discretion of the clinic as the doctors are obstetricians and gynecologists who might have to attend to last-minute emergency deliveries or surgeries. We sincerely apologize for any inconvenience caused in advance during such occurrences.",
    descriptionHtml:
      '<h4 data-mce-fragment="1">Her Basic Fertility Test goes beyond a simple routine checkup to enlighten you on the state of your reproductive well-being.</h4><ul data-mce-fragment="1"><li class="listType">In-depth assessment of your ovarian reserve<br></li><li class="listType">Detects potential uterine or ovarian abnormalities for a holistic evaluation</li><li class="listType">Includes an ultrasound scan to identify fertility issues like ovarian cysts and endometriosis</li></ul><h4>Make time for an in-clinic visit to gain invaluable insights about your reproductive health and fertility levels. </h4>',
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
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
      ],
    },
    tags: ["Clinical Tests"],
    productType: "Fertility & Family Planning",
  },
  {
    id: "9342003413301",
    title: "Fertility Expert Support",
    description:
      "Connect with our Fertility Consultants for expert guidance on your fertility journey. Book personalised online consultations to learn more about fertility and hormonal health at your convenience with utmost discretion. Features Personalised Guidance: Receive actionable advice, tips, and other information tailored to your unique health needs so you can navigate your fertility journey with ease. Comprehensive Information: Gain detailed insights into fertility services and follow-up procedures to understand your options and achieve your health goals more quickly. No Referrals Needed: Skip the long queues at fertility clinics and hospitals by hopping on an online call with our Fertility Consultants anytime, anywhere. How to use Step 1: Book A Call Book an online call with one of our Fertility Consultants — choose a date and time that works best with your schedule. Step 2: Fertility Consultation Engage in a 30-minute consultation with your Fertility Consultant, who will provide detailed advice tailored to your specific needs and concerns. Step 3: Follow-Up Support After your initial call, attend as many follow-up calls as you need to address any further questions or concerns that may arise. Benefits Make Informed Decisions: Getting clarity on your fertility and hormonal health empowers you to choose what’s best for you on your own terms without being overwhelmed by online and offline information. Compassionate Support: Our Fertility Consultants pride themselves on providing a non-judgmental, safe space to help you ride the emotional highs and lows of trying to conceive or delaying conception. Full Discretion: Enjoy the privacy and confidentiality of online consultations, allowing you to discuss sensitive topics without compromising your personal information.",
    descriptionHtml:
      '<h4><span style="font-weight: 400;">Connect with our Fertility Consultants for expert guidance on your fertility journey. Book personalised online consultations to learn more about fertility and hormonal health at your convenience with utmost discretion.</span></h4>\n<p> </p>\n<h2 data-mce-fragment="1"><strong>Features</strong></h2>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>Personalised Guidance:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Receive actionable advice, tips, and other information tailored to your unique health needs so you can navigate your fertility journey with ease.</span>\n</h4>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>Comprehensive Information:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Gain detailed insights into fertility services and follow-up procedures to understand your options and achieve your health goals more quickly.</span>\n</h4>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>No Referrals Needed:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Skip the long queues at fertility clinics and hospitals by hopping on an online call with our Fertility Consultants anytime, anywhere.</span>\n</h4>\n<div data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<p><br></p>\n<h2><strong>How to use</strong></h2>\n</div>\n<h4><b>Step 1: Book A Call  </b></h4>\n<h4>\n<span style="font-weight: 400;" data-mce-style="font-weight: 400;">Book an online call with one of our Fertility Consultants — choose a date and time that works best with your schedule. </span><strong></strong>\n</h4>\n<h4><b>Step 2: Fertility Consultation </b></h4>\n<h4>\n<span style="font-weight: 400;" data-mce-style="font-weight: 400;">Engage in a 30-minute consultation with your Fertility Consultant, who will provide detailed advice tailored to your specific needs and concerns.</span><strong></strong>\n</h4>\n<h4><b>Step 3: Follow-Up Support </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">After your initial call, attend as many follow-up calls as you need to address any further questions or concerns that may arise.</span></h4>\n<h2>\n<strong></strong><br>\n</h2>\n<h2><strong>Benefits</strong></h2>\n<h4>\n<b>Make Informed Decisions:</b><span style="font-weight: 400;"> Getting clarity on your fertility and hormonal health empowers you to choose what’s best for you on your own terms without being overwhelmed by online and offline information. </span>\n</h4>\n<h4>\n<b>Compassionate Support:</b><span style="font-weight: 400;"> Our Fertility Consultants pride themselves on providing a non-judgmental, safe space to help you ride the emotional highs and lows of trying to conceive or delaying conception.</span>\n</h4>\n<h4>\n<b>Full Discretion:</b><span style="font-weight: 400;"> Enjoy the privacy and confidentiality of online consultations, allowing you to discuss sensitive topics without compromising your personal information.</span>\n</h4>',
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
            originalSrc: "https://cdn.shopify.com/s/files/1/0868/9152/8501/files/DiscoveryCalls.png?v=1713513983",
          },
        },
      ],
    },
    variants: {
      edges: [
        {
          node: {
            id: "gid://shopify/ProductVariant/48806264340789",
            title: "30 mins",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
      ],
    },
    tags: [],
    productType: "",
  },
  {
    id: "9310311252277",
    title: "Coaches",
    description:
      "Discover all-rounded support from the start to the end of your fertility journey with Zora Health's expert coaching services. From enhancing your mental and emotional well-being to working with birth doulas, benefit from custom-tailored guidance to get pregnant with ease. Features Personalized Coaching: One-on-one sessions with experienced coaches to answer all your pressing questions about getting pregnant. Integrated Approach: An integrated coaching service that marries conventional and alternative therapies to improve your chances of pregnancy. Get Access to All Specialists: Work with fertility-related specialists of all niches, whether it’s fertility coaches, mental health therapists, and birth doulas. How to use Step 1: Initial Assessment Your Fertility Coach will begin with a thorough health assessment to understand your individual needs, concerns, and goals. Step 2: Customized Plan Your dedicated Coach will develop a personalized plan designed to address your specific fertility challenges and aspirations. Step 3: Ongoing Support Engage in regular coaching sessions with experts of different niches to ensure you’re on the right track to getting pregnant. Benefits Conceive With Confidence: Navigate the ups and downs of getting pregnant with the dedicated support of your Fertility Coach to reach your end goal more quickly. Compassionate Expert Support: Your fertility coach will handhold you throughout your fertility journey, providing a safe, non-judgmental space because we know how challenging getting pregnant can be. Tailored Guidance For All: Whether you’re TTC naturally or undergoing IVF, receive tailored support from our experienced coaches. Holistic Fertility Coaching: Our approach holistically addresses physical, emotional, and mental aspects to create a multi-faceted fertility roadmap for you.",
    descriptionHtml:
      '<h4 data-mce-fragment="1"><span data-mce-fragment="1" style="font-weight: 400;" data-mce-style="font-weight: 400;">Discover all-rounded support from the start to the end of your fertility journey with Zora Health\'s expert coaching services. </span></h4>\n<h4 data-mce-fragment="1"><span data-mce-fragment="1" style="font-weight: 400;" data-mce-style="font-weight: 400;">From enhancing your mental and emotional well-being to working with birth doulas, benefit from custom-tailored guidance to get pregnant with ease.</span></h4>\n<p> </p>\n<h2 data-mce-fragment="1" style="text-align: left;"><strong>Features</strong></h2>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>Personalized Coaching:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> One-on-one sessions with experienced coaches to answer all your pressing questions about getting pregnant.</span>\n</h4>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>Integrated Approach:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> An integrated coaching service that marries conventional and alternative therapies to improve your chances of pregnancy. </span>\n</h4>\n<h4 data-mce-fragment="1">\n<b>Get Access to All Specialists:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Work with fertility-related specialists of all niches, whether it’s fertility coaches, mental health therapists, and birth doulas.</span>\n</h4>\n<p data-mce-fragment="1"><br></p>\n<h2 data-mce-fragment="1"><strong>How to use</strong></h2>\n<h4><b>Step 1: Initial Assessment</b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Your Fertility Coach will begin with a thorough health assessment to understand your individual needs, concerns, and goals.</span></h4>\n<h4><b>Step 2: Customized Plan </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Your dedicated Coach will develop a personalized plan designed to address your specific fertility challenges and aspirations.</span></h4>\n<h4><b>Step 3: Ongoing Support </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Engage in regular coaching sessions with experts of different niches to ensure you’re on the right track to getting pregnant.</span></h4>\n<p><br></p>\n<h2><strong>Benefits</strong></h2>\n<h4>\n<b>Conceive With Confidence:</b><span style="font-weight: 400;"> Navigate the ups and downs of getting pregnant with the dedicated support of your Fertility Coach to reach your end goal more quickly. </span>\n</h4>\n<h4>\n<b>Compassionate Expert Support:</b><span style="font-weight: 400;"> Your fertility coach will handhold you throughout your fertility journey, providing a safe, non-judgmental space because we know how challenging getting pregnant can be. </span>\n</h4>\n<h4>\n<b>Tailored Guidance For All:</b><span style="font-weight: 400;"> Whether you’re TTC naturally or undergoing IVF, receive tailored support from our experienced coaches. </span>\n</h4>\n<h4>\n<b>Holistic Fertility Coaching:</b><span style="font-weight: 400;"> Our approach holistically addresses physical, emotional, and mental aspects to create a multi-faceted fertility roadmap for you. </span>\n</h4>',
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
            originalSrc: "https://cdn.shopify.com/s/files/1/0868/9152/8501/files/Coaches.png?v=1713512163",
          },
        },
      ],
    },
    variants: {
      edges: [
        {
          node: {
            id: "gid://shopify/ProductVariant/49022188650805",
            title: "Mental Health",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
        {
          node: {
            id: "gid://shopify/ProductVariant/49022188683573",
            title: "Fertility Health",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
        {
          node: {
            id: "gid://shopify/ProductVariant/49022188716341",
            title: "Nutritional Health",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
        {
          node: {
            id: "gid://shopify/ProductVariant/49022188749109",
            title: "Doulas",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
      ],
    },
    tags: [],
    productType: "Fertility & Family Planning",
  },
  {
    id: "9305122603317",
    title: "His Fertility Test",
    description:
      "His Fertility Test is a discreet and highly accurate at-home sperm test kit that analyses your semen health within a few minutes. Discover the details about your sperm count, motility, and morphology without going down to the clinic or hospital, so you can plan the next course of action when trying to conceive with your partner. Approved by Singapore’s Health Sciences Authority (HSA). Features Semen Analysis: By detecting specific protein 10 (SP-10) in human semen, His Fertility Test analyses your sperm count, sperm motility (movement), and sperm morphology (appearance) to give you an accurate overview of your fertility status. Designed For At-Home Usage: This easy-to-use, non-invasive sperm test kit is meant to be used at home without requiring a visit to the clinic or assistance from medical professionals. Get Results Within Minutes: Instead of waiting for a few business days for a clinic to send you a fertility report, you can get highly accurate results within a few minutes of using our at-home sperm test kit. How to use Step 1: Pre-Test Preparations Before beginning the test, it's important to abstain from any sexual activity for a period of 3 to 7 days. This ensures that the specimen's quality is optimal for an accurate assessment of sperm concentration. Step 2: Collect the Semen Collect the semen in the collection cup provided, taking care to avoid contamination. Step 3: Prepare The Sample Gently shake the collected semen and leave the cup to stand at room temperature for 1 hour until it liquefies. Avoid using it if it has been more than 12 hours. Remove the test cassette from its foil pouch and place it horizontally on a flat surface. Then, draw 0.1ml of semen into the semen transfer device and release it in the vial of sample dilution buffer provided. Turn the vial upside down 5-10 times to ensure the semen sample and test solution are mixed well. Step 4: Test The Semen Hold the diluted solution upright and open the cap of the specimen collection tube. Invert to release 2 full drops of the mixture into the specimen well of the test cassette. Make sure there are no air bubbles present. Step 5: Read The Results Wait for 5 minutes before reading the results. Avoid interpreting the test results after 10 minutes or more have passed. For an accurate interpretation of your semen analysis results, kindly follow the instructional pamphlet that comes with the test kit or seek advice from a licensed medical professional. Benefits Privacy Guaranteed: Our at-home sperm test kit offers you full confidentiality of your personal details in the privacy of your own home that isn’t possible within a clinical setting. Time-Saving Convenience: Instead of inconvenient in-clinic visits and long wait times, get the clarity you need in just a few minutes. Accessible For Everyone: No matter your age or location, you can test your sperm health with our at-home sperm test kit that’s available to everyone, no doctor’s prescription or referral needed.",
    descriptionHtml:
      '<h4 data-mce-fragment="1"><span style="font-weight: 400;" data-mce-style="font-weight: 400;">His Fertility Test is a discreet and highly accurate at-home sperm test kit that analyses your semen health within a few minutes. Discover the details about your sperm count, motility, and morphology without going down to the clinic or hospital, so you can plan the next course of action when trying to conceive with your partner. Approved by Singapore’s Health Sciences Authority (HSA).</span></h4>\n<p data-mce-fragment="1"><br></p>\n<h2 data-mce-fragment="1">\n<strong>Features</strong><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"></span>\n</h2>\n<h4 data-mce-style="padding-left: 40px;"><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"><b>Semen Analysis:</b> By detecting specific protein 10 (SP-10) in human semen, His Fertility Test analyses your sperm count, sperm motility (movement), and sperm morphology (appearance) to give you an accurate overview of your fertility status.</span></h4>\n<h4 data-mce-style="padding-left: 40px;">\n<b>Designed For At-Home Usage:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> This easy-to-use, non-invasive sperm test kit is meant to be used at home without requiring a visit to the clinic or assistance from medical professionals.</span>\n</h4>\n<h4 data-mce-style="padding-left: 40px;">\n<b>Get Results Within Minutes:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Instead of waiting for a few business days for a clinic to send you a fertility report, you can get highly accurate results within a few minutes of using our at-home sperm test kit.</span>\n</h4>\n<p><br></p>\n<h2>\n<strong>How to use</strong><br>\n</h2>\n<h4><b>Step 1: Pre-Test Preparations </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Before beginning the test, it\'s important to abstain from any sexual activity for a period of 3 to 7 days. This ensures that the specimen\'s quality is optimal for an accurate assessment of sperm concentration.</span></h4>\n<h4><b>Step 2: Collect the Semen </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Collect the semen in the collection cup provided, taking care to avoid contamination. </span></h4>\n<h4><b>Step 3: Prepare The Sample </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Gently shake the collected semen and leave the cup to stand at room temperature for 1 hour until it liquefies. Avoid using it if it has been more than 12 hours.</span></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Remove the test cassette from its foil pouch and place it horizontally on a flat surface. Then, draw 0.1ml of semen into the semen transfer device and release it in the vial of sample dilution buffer provided. Turn the vial upside down 5-10 times to ensure the semen sample and test solution are mixed well. </span></h4>\n<h4><b>Step 4: Test The Semen</b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Hold the diluted solution upright and open the cap of the specimen collection tube. Invert to release 2 full drops of the mixture into the specimen well of the test cassette. Make sure there are no air bubbles present. </span></h4>\n<h4><b>Step 5: Read The Results </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Wait for 5 minutes before reading the results. Avoid interpreting the test results after 10 minutes or more have passed. </span></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">For an accurate interpretation of your semen analysis results, kindly follow the instructional pamphlet that comes with the test kit or seek advice from a licensed medical professional.</span></h4>\n<p><br></p>\n<h2><strong>Benefits</strong></h2>\n<h4>\n<b data-mce-fragment="1">Privacy Guaranteed:</b><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"> Our at-home sperm test kit offers you full confidentiality of your personal details in the privacy of your own home that isn’t possible within a clinical setting.</span>\n</h4>\n<h4>\n<span style="font-weight: 400;" data-mce-style="font-weight: 400;"><b>Time-Saving Convenience:</b> Instead of inconvenient in-clinic visits and long wait times, get the clarity you need in just a few minutes.</span><span style="font-weight: 400;" data-mce-style="font-weight: 400;"></span>\n</h4>\n<h4>\n<b>Accessible For Everyone:</b><span style="font-weight: 400;"> No matter your age or location, you can test your sperm health with our at-home sperm test kit that’s available to everyone, no doctor’s prescription or referral needed.</span>\n</h4>\n<div><br></div>',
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
            originalSrc:
              "https://cdn.shopify.com/s/files/1/0868/9152/8501/files/MaleFertilityRapidTest_d4e0186f-1acb-415a-8c30-737791440d7e.png?v=1723096256",
          },
        },
      ],
    },
    variants: {
      edges: [
        {
          node: {
            id: "gid://shopify/ProductVariant/48623555150133",
            title: "Default Title",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
      ],
    },
    tags: ["Physical", "Self Test Kits"],
    productType: "Fertility & Family Planning",
  },
  {
    id: "9421582500149",
    title: "Her Ovulation Test Kit",
    description:
      "Given the short ovulation window in each menstrual cycle, identifying your most fertile days becomes crucial when trying to conceive. Her Ovulation Test analyses a key fertility hormone, Luteinising Hormone (LH), in your urine to accurately identify your fertile period for babymaking sex. Approved by Singapore’s Health Sciences Authority (HSA). Features >99.0% Accuracy: Unlike other test kits with only 99% accuracy, Her Ovulation Test determines your fertile period with even greater precision. Results In 10 Minutes: Rather than waste time waiting for an in-clinic report, find out if you’re fertile or not in just a few minutes to maximise your short ovulation period. Clear Result Indicators: Thanks to the test kit’s distinct control and test lines, you’re guaranteed easy-to-interpret results. How to use Step 1: Pre-Test Preparations Follow the directions on the instructional pamphlet provided to determine when you should start testing based on the length of your menstrual cycle. Step 2: Unwrap The Test Kit Take out the test device from its foil packaging and remove the cap to expose its absorbent tip. Ensure the exposed absorbent tip faces downwards. Step 2: Collect The Urine Sample Urinate only on the absorbent tip of the test device until it's completely wet. Afterwards, immediately replace the device’s cap and lay it on a flat surface with the windows facing upwards. Step 3: Read The Results Wait for 10 minutes before reading the results. Avoid interpreting the test results after 10 minutes or more have passed. For an accurate interpretation of your ovulation period, kindly follow the instructional pamphlet that comes with the test kit or seek advice from a licensed medical professional. Benefits Never Miss Your Fertile Window: Regularly testing helps pinpoint your ovulation period with confidence, so you never miss out on your most fertile days for sex again. Budget-Friendly Fertility Tracking: Our ovulation tests are designed to help you track your fertility levels every month in a sustainable, cost-effective way. Ease Of Use: From the simple instructions to the straightforward test results, rest assured that there is no room for confusion, misinterpretation, or incomprehension.",
    descriptionHtml:
      '<h4 data-mce-fragment="1"><span style="font-weight: 400;">Given the short ovulation window in each menstrual cycle, identifying your most fertile days becomes crucial when trying to conceive. Her Ovulation Test analyses a key fertility hormone, Luteinising Hormone (LH), in your urine to accurately identify your fertile period for babymaking sex. Approved by Singapore’s Health Sciences Authority (HSA).</span></h4>\n<p> </p>\n<h2 data-mce-fragment="1">\n<strong data-mce-fragment="1">Features</strong><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"></span>\n</h2>\n<h4>\n<b data-mce-fragment="1">&gt;99.0% Accuracy:</b><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"> Unlike other test kits with only 99% accuracy, Her Ovulation Test determines your fertile period with even greater precision.</span><br>\n</h4>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>Results In 10 Minutes:</b><span style="font-weight: 400;"> Rather than waste time waiting for an in-clinic report, find out if you’re fertile or not in just a few minutes to maximise your short ovulation period.</span>\n</h4>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>Clear Result Indicators:</b><span style="font-weight: 400;"> Thanks to the test kit’s distinct control and test lines, you’re guaranteed easy-to-interpret results.</span>\n</h4>\n<p> </p>\n<h2 data-mce-fragment="1">\n<strong data-mce-fragment="1">How to use</strong><br data-mce-fragment="1">\n</h2>\n<h4><b>Step 1: Pre-Test Preparations </b></h4>\n<h4><span style="font-weight: 400;">Follow the directions on the instructional pamphlet provided to determine when you should start testing based on the length of your menstrual cycle. </span></h4>\n<h4><b>Step 2: Unwrap The Test Kit </b></h4>\n<h4><span style="font-weight: 400;">Take out the test device from its foil packaging and remove the cap to expose its absorbent tip. Ensure the exposed absorbent tip faces downwards. </span></h4>\n<h4><b>Step 2: Collect The Urine Sample </b></h4>\n<h4><span style="font-weight: 400;">Urinate only on the absorbent tip of the test device until it\'s completely wet. Afterwards, immediately replace the device’s cap and lay it on a flat surface with the windows facing upwards. </span></h4>\n<h4><b>Step 3: Read The Results </b></h4>\n<h4><span style="font-weight: 400;">Wait for 10 minutes before reading the results. Avoid interpreting the test results after 10 minutes or more have passed.</span></h4>\n<h4><span style="font-weight: 400;">For an accurate interpretation of your ovulation period, kindly follow the instructional pamphlet that comes with the test kit or seek advice from a licensed medical professional. </span></h4>\n<p> </p>\n<h2 data-mce-fragment="1"><strong data-mce-fragment="1">Benefits</strong></h2>\n<h4>\n<b data-mce-fragment="1">Never Miss Your Fertile Window:</b><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"> Regularly testing helps pinpoint your ovulation period with confidence, so you never miss out on your most fertile days for sex again.</span>\n</h4>\n<h4>\n<b data-mce-fragment="1">Budget-Friendly Fertility Tracking:</b><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"> Our ovulation tests are designed to help you track your fertility levels every month in a sustainable, cost-effective way.</span>\n</h4>\n<div data-mce-fragment="1">\n<h4>\n<b>Ease Of Use:</b><span style="font-weight: 400;"> From the simple instructions to the straightforward test results, rest assured that there is no room for confusion, misinterpretation, or incomprehension. </span>\n</h4>\n</div>',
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
            originalSrc:
              "https://cdn.shopify.com/s/files/1/0868/9152/8501/files/LHOvulationRapidTest_33fc048d-b3ef-4f20-af60-cf71dcd5ad2a.png?v=1723096190",
          },
        },
      ],
    },
    variants: {
      edges: [
        {
          node: {
            id: "gid://shopify/ProductVariant/48989296689461",
            title: "1 Only",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
        {
          node: {
            id: "gid://shopify/ProductVariant/48989296722229",
            title: "Bundle of 3",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
        {
          node: {
            id: "gid://shopify/ProductVariant/48989296754997",
            title: "Bundle of 6",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
      ],
    },
    tags: ["Physical", "Self Test Kits"],
    productType: "Fertility & Family Planning",
  },
  {
    id: "9421251674421",
    title: "Her Pregnancy Test",
    description:
      "Her Pregnancy Test provides quick, reliable, and highly accurate results for early pregnancy detection. It analyses the amount of human chorionic gonadotropin (hCG) hormone secreted in the urine, a clear indicator of pregnancy. Rest assured that our pregnancy test kit is approved by Singapore’s Health Sciences Authority (HSA) and the U.S. Food and Drug Administration (FDA). Features Quick 3-Minute Results: Get accurate pregnancy test results in 3 minutes or less, providing clarity and reassurance when you need them most. User-Friendly Design: With clear instructions and intuitive features, our test kit is easy for anyone to use in the comfort of their home. HSA & FDA-Approved: This pregnancy test's reliability and safety standards meet the stringent regulatory criteria established by leading health authorities worldwide. How to use Step 1: Unwrap The Test Kit Take out the test device from its foil packaging and remove the cap to expose its absorbent tip. Ensure the exposed absorbent tip faces downwards and the device is used within an hour and with the first morning pee. Step 2: Collect The Urine Sample Urinate only on the absorbent tip of the test device until it's completely wet. Afterwards, replace the device’s cap and lay it on a flat surface with the windows facing upwards. Step 3: Read The Results Wait for 5 minutes before reading the results. Avoid interpreting the test results after 5 minutes or more have passed. For an accurate interpretation of your test results, kindly follow the instructional pamphlet that comes with the test kit or seek advice from a licensed medical professional. Benefits Convenient Home Testing: Experience the ease of confirming your pregnancy status in the privacy of your own home, eliminating the need for in-clinic visits and medical reports. No More Guesswork: With >99.0% accuracy, this test kit clarifies any doubts you might have as early as the first day you have missed your period. Affordable Pregnancy Testing: Enjoy reliable results at highly reasonable costs without sacrificing the test accuracy.",
    descriptionHtml:
      '<h4><span style="font-weight: 400;">Her Pregnancy Test provides quick, reliable, and highly accurate results for early pregnancy detection. It analyses the amount of human chorionic gonadotropin (hCG) hormone secreted in the urine, a clear indicator of pregnancy. Rest assured that our pregnancy test kit is approved by Singapore’s Health Sciences Authority (HSA) and the U.S. Food and Drug Administration (FDA). </span></h4>\n<p data-mce-fragment="1"><br data-mce-fragment="1"></p>\n<h2 data-mce-fragment="1">\n<strong data-mce-fragment="1">Features</strong><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"></span>\n</h2>\n<h4>\n<b data-mce-fragment="1">Quick 3-Minute Results:</b><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"> Get accurate pregnancy test results in 3 minutes or less, providing clarity and reassurance when you need them most. </span><br>\n</h4>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>User-Friendly Design:</b><span style="font-weight: 400;"> With clear instructions and intuitive features, our test kit is easy for anyone to use in the comfort of their home. </span>\n</h4>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>HSA &amp; FDA-Approved:</b><span style="font-weight: 400;"> This pregnancy test\'s reliability and safety standards meet the stringent regulatory criteria established by leading health authorities worldwide.</span>\n</h4>\n<p data-mce-fragment="1"><br data-mce-fragment="1"></p>\n<h2 data-mce-fragment="1">\n<strong data-mce-fragment="1">How to use</strong><br data-mce-fragment="1">\n</h2>\n<h4><b>Step 1: Unwrap The Test Kit </b></h4>\n<h4>\n<span style="font-weight: 400;">Take out the test device from its foil packaging and remove the cap to expose its absorbent tip. Ensure the exposed absorbent tip faces downwards and the device is used within an hour and </span><b>with the first morning pee</b><span style="font-weight: 400;">. </span>\n</h4>\n<h4><b>Step 2: Collect The Urine Sample </b></h4>\n<h4><span style="font-weight: 400;">Urinate only on the absorbent tip of the test device until it\'s completely wet. Afterwards, replace the device’s cap and lay it on a flat surface with the windows facing upwards. </span></h4>\n<h4><b>Step 3: Read The Results </b></h4>\n<h4><span style="font-weight: 400;">Wait for 5 minutes before reading the results. Avoid interpreting the test results after 5 minutes or more have passed.</span></h4>\n<h4><span style="font-weight: 400;">For an accurate interpretation of your test results, kindly follow the instructional pamphlet that comes with the test kit or seek advice from a licensed medical professional. </span></h4>\n<p data-mce-fragment="1"><br data-mce-fragment="1"></p>\n<h2 data-mce-fragment="1"><strong data-mce-fragment="1">Benefits</strong></h2>\n<h4>\n<b data-mce-fragment="1">Convenient Home Testing:</b><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"> Experience the ease of confirming your pregnancy status in the privacy of your own home, eliminating the need for in-clinic visits and medical reports.</span>\n</h4>\n<h4>\n<b data-mce-fragment="1">No More Guesswork:</b><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"> With &gt;99.0% accuracy, this test kit clarifies any doubts you might have as early as the first day you have missed your period.</span>\n</h4>\n<h4 data-mce-fragment="1">\n<b>Affordable Pregnancy Testing:</b><span style="font-weight: 400;"> Enjoy reliable results at highly reasonable costs without sacrificing the test accuracy.</span>\n</h4>\n<p><br></p>',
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
            originalSrc:
              "https://cdn.shopify.com/s/files/1/0868/9152/8501/files/HCGPregnancyRapidTest_a4dff161-c5db-4d2f-8471-03befc012493.png?v=1723096234",
          },
        },
      ],
    },
    variants: {
      edges: [
        {
          node: {
            id: "gid://shopify/ProductVariant/48989304193333",
            title: "1 Only",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
        {
          node: {
            id: "gid://shopify/ProductVariant/48989304226101",
            title: "Bundle of 3",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
        {
          node: {
            id: "gid://shopify/ProductVariant/48989304258869",
            title: "Bundle of 6",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
      ],
    },
    tags: ["Physical", "Self Test Kits"],
    productType: "Fertility & Family Planning",
  },
  {
    id: "9305480266037",
    title: "Her Comprehensive Fertility Test",
    description:
      "As female fertility begins to decline as early as age 30, Her Comprehensive Fertility Test helps you to be proactive about your reproductive health. Testing for six key hormones, like AMH (Anti-Mullerian Hormone) and FSH (Follicle-Stimulating Hormone), alongside a transvaginal ultrasound and a specialist review, gain valuable insights about your fertility status now. Key Features: Hormone Tests: Our package includes a series of hormone tests to evaluate various aspects of female fertility, including Anti-Mullerian Hormone (AMH) for assessing egg reserve, Prolactin (PRL), Estradiol (E2), Luteinising Hormone (LH), Follicle-Stimulating Hormone (FSH), and Thyroid-Stimulating Hormone (TSH). Transvaginal Ultrasound: A transvaginal ultrasound is performed to visualise the reproductive organs, providing additional information about your ovaries, uterus, and fallopian tubes. Fertility Specialist Review: After the initial blood tests, a 2nd clinical visit is needed for a comprehensive review session with our fertility specialist. How to use Step 1: Schedule Your Appointment Schedule your appointment between Day 3 to Day 5 of your menstrual cycle and contact us on the first day of your period. If you have added on the Pap smear test, avoid scheduling your appointment during your menstrual cycle. Step 2: Hormone Tests Undergo blood tests to assess hormone levels critical for fertility between Day 3 to Day 5 of your cycle. Step 3: Specialist Consultation Meet with your fertility specialist at least 2 weeks after your blood tests to review results, discuss findings, and explore treatment options if needed. A transvaginal ultrasound would also be conducted then. Benefits Comprehensive Evaluation: Gain a thorough understanding of your fertility profile through detailed hormone testing, ultrasound imaging, and specialist review to detect potential health issues early on for timely intervention. Personalised Guidance: Receive tailored recommendations and treatment plans from our experienced fertility specialists, enabling you to take proactive steps towards enhancing your reproductive health and achieving your fertility goals. Empowered Confidence: Take control of your family planning with peace of mind, courtesy of the expert guidance and support from our dedicated team.",
    descriptionHtml:
      '<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">As female fertility begins to decline as early as age 30, Her Comprehensive Fertility Test helps you to be proactive about your reproductive health. Testing for six key hormones, like AMH (Anti-Mullerian Hormone) and FSH (Follicle-Stimulating Hormone), alongside a transvaginal ultrasound and a specialist review, gain valuable insights about your fertility status now.</span></h4>\n<p> </p>\n<h2><strong>Key Features:</strong></h2>\n<h4>\n<b>Hormone Tests:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Our package includes a series of hormone tests to evaluate various aspects of female fertility, including Anti-Mullerian Hormone (AMH) for assessing egg reserve, Prolactin (PRL), Estradiol (E2), Luteinising Hormone (LH), Follicle-Stimulating Hormone (FSH), and Thyroid-Stimulating Hormone (TSH).</span>\n</h4>\n<h4>\n<b>Transvaginal Ultrasound: </b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> A transvaginal ultrasound is performed to visualise the reproductive organs, providing additional information about your ovaries, uterus, and fallopian tubes.</span>\n</h4>\n<h4>\n<b>Fertility Specialist Review:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> After the initial blood tests, a 2nd clinical visit is needed for a comprehensive review session with our fertility specialist.</span>\n</h4>\n<p><br></p>\n<h2>\n<strong>How to use</strong><br>\n</h2>\n<p><b>Step 1: Schedule Your Appointment </b></p>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Schedule your appointment between Day 3 to Day 5 of your menstrual cycle and contact us on the first day of your period. If you have added on the Pap smear test, avoid scheduling your appointment during your menstrual cycle. </span></h4>\n<p><b>Step 2: Hormone Tests </b></p>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Undergo blood tests to assess hormone levels critical for fertility between Day 3 to Day 5 of your cycle.</span></h4>\n<p><b>Step 3: Specialist Consultation </b></p>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Meet with your fertility specialist at least 2 weeks after your blood tests to review results, discuss findings, and explore treatment options if needed. A transvaginal ultrasound would also be conducted then. </span></h4>\n<p><br></p>\n<h2><strong>Benefits</strong></h2>\n<h4>\n<b>Comprehensive Evaluation:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Gain a thorough understanding of your fertility profile through detailed hormone testing, ultrasound imaging, and specialist review to detect potential health issues early on for timely intervention.</span>\n</h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;"><b>Personalised Guidance:</b> Receive tailored recommendations and treatment plans from our experienced fertility specialists, enabling you to take proactive steps towards enhancing your reproductive health and achieving your fertility goals.</span></h4>\n<h4>\n<b>Empowered Confidence:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Take control of your family planning with peace of mind, courtesy of the expert guidance and support from our dedicated team. </span>\n</h4>',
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
            originalSrc: "https://cdn.shopify.com/s/files/1/0868/9152/8501/files/HerComprehensiveFertilityTest.png?v=1723091193",
          },
        },
      ],
    },
    variants: {
      edges: [
        {
          node: {
            id: "gid://shopify/ProductVariant/48625843077429",
            title: "Default Title",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
      ],
    },
    tags: ["Clinical Tests"],
    productType: "Fertility & Family Planning",
  },
  {
    id: "9310097113397",
    title: "Couple Fertility Screening Package",
    description:
      "Confidently embark on parenthood with our comprehensive Couple Fertility Screening Package. Designed for aspiring parents, our Screening Package thoroughly assesses your and your partner’s fertility health. Uncover potential barriers to natural conception and be empowered to make more informed decisions on family planning. Get ready for a healthy pregnancy in the near future. Features Comprehensive Blood Tests (Female): An in-depth analysis of 14 components, including Full Blood Count, Blood Group & Rhesus Factor, Immune status, and Hormone levels. Pelvic Ultrasound Scan (Female): A non-invasive diagnostic exam of the female reproductive organs to identify any abnormalities (fibroids, cysts) and examine the uterus, ovaries, and fallopian tubes. Semen Analysis (Male): A thorough evaluation of your sperm health, including key fertility metrics like sperm count, motility, and morphology. Expert Consultation: One-on-one session with your Fertility Specialist, who will review your and your partner’s reproductive health based on your fertility history and test results. How to use Step 1: Pre-Appointment Preparation Upon purchase, you will receive appointment scheduling details and be prompted to fill out a short questionnaire. Step 2: Screening Session You and your partner will undergo blood tests (female), a pelvic ultrasound scan (female), and a semen analysis (male) at our clinic. Step 3: Consultation with Fertility Specialist Meet with our Fertility Specialist for a detailed review of your and your partner’s results. Benefits Family Planning With Confidence: Get the full picture of your and your partner's fertility health to make more empowered choices around family planning. Identify Potential Fertility Obstacles: Detect and address potential health concerns that might affect natural conception early on to decide if a tailored treatment plan is needed. Compassionate Guidance From Experts: Receive tailored support and expert advice from your dedicated Fertility Specialist to decide when to continue trying naturally or explore advanced fertility treatments like IUI and IVF. Privacy Guaranteed: Get your & your partner’s fertility levels checked in a safe, discreet clinic environment. Reduce Stress & Anxiety: Clarity of your fertility health paired with expert guidance gives you the reassurance you need to keep your negative emotions in check. Strengthen Your Bond: Deepen your connection with your partner as you navigate your fertility journey together, fostering unity and understanding.",
    descriptionHtml:
      '<h4 data-mce-fragment="1"><span data-mce-fragment="1" style="font-weight: 400;" data-mce-style="font-weight: 400;">Confidently embark on parenthood with our comprehensive Couple Fertility Screening Package.</span></h4>\n<h4 data-mce-fragment="1"><span data-mce-fragment="1" style="font-weight: 400;" data-mce-style="font-weight: 400;">Designed for aspiring parents, our Screening Package thoroughly assesses your and your partner’s fertility health. Uncover potential barriers to natural conception and be empowered to make more informed decisions on family planning.</span></h4>\n<h4 data-mce-fragment="1"><span data-mce-fragment="1" style="font-weight: 400;" data-mce-style="font-weight: 400;">Get ready for a healthy pregnancy in the near future.</span></h4>\n<p data-mce-fragment="1"> </p>\n<h2 data-mce-fragment="1"><strong>Features</strong></h2>\n<h4 data-mce-fragment="1"><span data-mce-fragment="1" style="font-weight: 400;" data-mce-style="font-weight: 400;"><b>Comprehensive Blood Tests (Female):</b> An in-depth analysis of 14 components, including Full Blood Count, Blood Group &amp; Rhesus Factor, Immune status, and Hormone levels.</span></h4>\n<h4 data-mce-fragment="1"><span data-mce-fragment="1" style="font-weight: 400;" data-mce-style="font-weight: 400;"><b>Pelvic Ultrasound Scan (Female): </b>A non-invasive diagnostic exam of the female reproductive organs to identify any abnormalities (fibroids, cysts) and examine the uterus, ovaries, and fallopian tubes.</span></h4>\n<h4 data-mce-fragment="1"><span data-mce-fragment="1" style="font-weight: 400;" data-mce-style="font-weight: 400;"><b>Semen Analysis (Male): </b>A thorough evaluation of your sperm health, including key fertility metrics like sperm count, motility, and morphology.</span></h4>\n<h4 data-mce-fragment="1">\n<b>Expert Consultation:</b><span style="font-weight: 400;"> One-on-one session with your Fertility Specialist, who will review your and your partner’s reproductive health based on your fertility history and test results.</span>\n</h4>\n<h4 data-mce-fragment="1"><br></h4>\n<h2 data-mce-fragment="1"><strong>How to use</strong></h2>\n<h4><b>Step 1: Pre-Appointment Preparation</b></h4>\n<h4>\n<span style="font-weight: 400;">Upon purchase, you will receive appointment scheduling details and be prompted to fill out a short questionnaire.</span><strong></strong>\n</h4>\n<h4><b>Step 2: Screening Session </b></h4>\n<h4>\n<span style="font-weight: 400;">You and your partner will undergo blood tests (female), a pelvic ultrasound scan (female), and a semen analysis (male) at our clinic. </span><strong></strong>\n</h4>\n<h4><b>Step 3: Consultation with Fertility Specialist </b></h4>\n<h4><span style="font-weight: 400;">Meet with our Fertility Specialist for a detailed review of your and your partner’s results.</span></h4>\n<p> </p>\n<h2><strong>Benefits</strong></h2>\n<h4 data-mce-style="padding-left: 40px;">\n<b>Family Planning With Confidence:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Get the full picture of your and your partner\'s fertility health to make more empowered choices around family planning. </span>\n</h4>\n<h4 data-mce-style="padding-left: 40px;">\n<b>Identify Potential Fertility Obstacles:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Detect and address potential health concerns that might affect natural conception early on to decide if a tailored treatment plan is needed. </span>\n</h4>\n<h4 data-mce-style="padding-left: 40px;">\n<b>Compassionate Guidance From Experts: </b><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Receive tailored support and expert advice from your dedicated Fertility Specialist to decide when to continue trying naturally or explore advanced fertility treatments like IUI and IVF.</span><span style="font-weight: 400;" data-mce-style="font-weight: 400;"></span>\n</h4>\n<h4>\n<b>Privacy Guaranteed:</b><span style="font-weight: 400;"> Get your &amp; your partner’s fertility levels checked in a safe, discreet clinic environment.</span>\n</h4>\n<h4>\n<b>Reduce Stress &amp; Anxiety:</b><span style="font-weight: 400;"> Clarity of your fertility health paired with expert guidance gives you the reassurance you need to keep your negative emotions in check.</span>\n</h4>\n<h4>\n<b>Strengthen Your Bond:</b><span style="font-weight: 400;"> Deepen your connection with your partner as you navigate your fertility journey together, fostering unity and understanding. </span><span style="font-weight: 400;" data-mce-style="font-weight: 400;"></span>\n</h4>',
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
            originalSrc:
              "https://cdn.shopify.com/s/files/1/0868/9152/8501/files/CoupleFertilityScreeningPackage_d5f44351-0320-4386-915e-3bd785ef5b08.png?v=1723091132",
          },
        },
      ],
    },
    variants: {
      edges: [
        {
          node: {
            id: "gid://shopify/ProductVariant/48651554390325",
            title: "Default Title",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
      ],
    },
    tags: ["Clinical Tests"],
    productType: "Fertility & Family Planning",
  },
  {
    id: "9421362594101",
    title: "Follicle-Stimulating Hormone (FSH) Self-Test Kit",
    description:
      "Follicle-stimulating hormone (FSH) plays a key role for the female body, no matter if you’re trying to conceive or going through menopause. Our HSA-approved FSH Self-Test Kit allows you to gain deeper insights into your reproductive health so you can make more informed decisions. Get precise results within minutes in the comfort and privacy of your own home. Features Assess Your FSH Levels: Highly accurate urine test to determine your follicle-stimulating hormone level and understand if it’s affecting your reproductive health in any way. Easy To Use: Our FSH test kit is designed to be used at home by yourself without in-clinic visits or the assistance of a medical professional. Simply follow our How To Use guide below or the instructional pamphlet. Fast Results: Instead of waiting for a few business days for a clinical report, get precise results within minutes of using our self-test kit at home. How to use Step 1: Unwrap The Test Kit Take out the test device from its foil packaging and remove the cap to expose its absorbent tip. Ensure the exposed absorbent tip faces downwards and the device is used within an hour. Step 2: Collect The Urine Sample Urinate only on the absorbent tip of the test device until it's completely wet. Afterwards, replace the device’s cap and lay it on a flat surface with the windows facing upwards. Step 3: Read The Results Wait for 10 to 20 minutes before reading the results. Avoid interpreting the test results after 30 minutes or more have passed. For an accurate interpretation of your FSH levels, kindly follow the instructional pamphlet that comes with the test kit or seek advice from a licensed medical professional. Benefits Early Detection & Intervention: Detecting potential FSH-related issues early on allows for prompt medical intervention with regards to conception efforts or menopause management. Regular Monitoring: After the initial test, proactively tracking your FSH levels on a regular basis gives you a clearer overview of how your fertility levels and reproductive health fluctuates over time. Enjoy Comfort & Privacy At Home: Our self-test kit eliminates the need for long wait times and in-clinic visits, giving you the flexibility to discreetly check your FSH levels at home whenever you’re free.",
    descriptionHtml:
      '<h4 data-mce-fragment="1"><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Follicle-stimulating hormone (FSH) plays a key role for the female body, no matter if you’re trying to conceive or going through menopause. Our HSA-approved FSH Self-Test Kit allows you to gain deeper insights into your reproductive health so you can make more informed decisions. Get precise results within minutes in the comfort and privacy of your own home. </span></h4>\n<h2 data-mce-fragment="1">\n<strong data-mce-fragment="1"></strong><br>\n</h2>\n<h2 data-mce-fragment="1">\n<strong data-mce-fragment="1">Features</strong><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"></span>\n</h2>\n<h4>\n<b data-mce-fragment="1">Assess Your FSH Levels:</b><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"> Highly accurate urine test to determine your follicle-stimulating hormone level and understand if it’s affecting your reproductive health in any way. </span><br>\n</h4>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>Easy To Use:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Our FSH test kit is designed to be used at home by yourself without in-clinic visits or the assistance of a medical professional. Simply follow our </span><b>How To Use</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> guide below or the instructional pamphlet. </span>\n</h4>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>Fast Results:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Instead of waiting for a few business days for a clinical report, get precise results within minutes of using our self-test kit at home.</span>\n</h4>\n<p data-mce-fragment="1"><br data-mce-fragment="1"></p>\n<h2 data-mce-fragment="1">\n<strong data-mce-fragment="1">How to use</strong><br data-mce-fragment="1">\n</h2>\n<h4><b>Step 1: Unwrap The Test Kit</b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Take out the test device from its foil packaging and remove the cap to expose its absorbent tip. Ensure the exposed absorbent tip faces downwards and the device is used within an hour. </span></h4>\n<h4><b>Step 2: Collect The Urine Sample </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Urinate only on the absorbent tip of the test device until it\'s completely wet. Afterwards, replace the device’s cap and lay it on a flat surface with the windows facing upwards. </span></h4>\n<h4><b>Step 3: Read The Results </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Wait for 10 to 20 minutes before reading the results. Avoid interpreting the test results after 30 minutes or more have passed.</span></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">For an accurate interpretation of your FSH levels, kindly follow the instructional pamphlet that comes with the test kit or seek advice from a licensed medical professional.</span></h4>\n<h2 data-mce-fragment="1">\n<strong data-mce-fragment="1"></strong><br>\n</h2>\n<h2 data-mce-fragment="1"><strong data-mce-fragment="1">Benefits</strong></h2>\n<h4>\n<b data-mce-fragment="1">Early Detection &amp; Intervention:</b><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"> Detecting potential FSH-related issues early on allows for prompt medical intervention with regards to conception efforts or menopause management. </span>\n</h4>\n<h4>\n<b data-mce-fragment="1"></b><b data-mce-fragment="1">Regular Monitoring:</b><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"> After the initial test, proactively tracking your FSH levels on a regular basis gives you a clearer overview of how your fertility levels and reproductive health fluctuates over time. </span><br>\n</h4>\n<div data-mce-fragment="1">\n<h4>\n<b>Enjoy Comfort &amp; Privacy At Home:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Our self-test kit eliminates the need for long wait times and in-clinic visits, giving you the flexibility to discreetly check your FSH levels at home whenever you’re free. </span>\n</h4>\n</div>',
    priceRange: {
      minVariantPrice: {
        amount: {
          original_price: "220",
          discounted_price: "220",
          discount: "0",
        },
        currencyCode: "SGD",
      },
    },
    images: {
      edges: [
        {
          node: {
            originalSrc: "https://cdn.shopify.com/s/files/1/0868/9152/8501/files/FSHUrineTest_efb457e9-f427-4a7a-bed7-c0e970acb88d.png?v=1723096093",
          },
        },
      ],
    },
    variants: {
      edges: [
        {
          node: {
            id: "gid://shopify/ProductVariant/48989167157557",
            title: "Default Title",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
      ],
    },
    tags: ["Physical", "Self Test Kits"],
    productType: "Fertility & Family Planning",
  },
];

export const mock_product_reccomendations: ProductList[] = [
  {
    id: "9307161395509",
    title: "Her Basic Fertility Test",
    description:
      "Her Basic Fertility Test goes beyond a simple routine checkup to enlighten you on the state of your reproductive well-being. In-depth assessment of your ovarian reserve Detects potential uterine or ovarian abnormalities for a holistic evaluation Includes an ultrasound scan to identify fertility issues like ovarian cysts and endometriosis Make time for an in-clinic visit to gain invaluable insights about your reproductive health and fertility levels. Features AMH Blood Test: Discover precise insights about your ovarian reserve to better understand your fertility status. Pelvic Ultrasound: A non-invasive diagnostic test to examine your ovaries and uterus, accurately detecting any abnormalities. Expert Consultation: Receive personalized guidance from our Fertility Specialist that’s tailored to address your unique health goals. How to use Step 1: Pre-Appointment Preparation Upon purchase, you will receive appointment scheduling details and be prompted to fill out a short questionnaire. Step 2: Initial Clinic Visit Attend your scheduled AMH blood test appointment for a detailed assessment. Step 3: Analysis and Assessment After the blood test, our experts will analyze your results to gain comprehensive insights of your ovarian reserve. Step 4: Ultrasound Appointment Within 2-3 days, return to the clinic for a pelvic ultrasound to undergo thorough examination of your reproductive organs. Step 5: Consultation with Fertility Specialist Meet with our Fertility Specialist for a detailed review of your results. Receive expert recommendations and a tailored treatment plan (if needed) for a personalized fertility roadmap. Benefits Comprehensive Understanding: Gain profound insights into your fertility potential and overall reproductive health status. Early Detection & Proactive Management: Identify potential fertility concerns early on, enabling proactive measures and optimized treatment plans. Personalized Guidance: Receive tailored support and expert advice from your dedicated Fertility Specialist, addressing your individual needs and aspirations. Convenience and Flexibility: Schedule appointments conveniently, with weekend availability to suit your busy lifestyle. Holistic Approach: A seamless blend of advanced diagnostics and expert consultation for a thorough assessment. Feel Empowered: Take charge of your fertility journey with confidence, armed with knowledge and support from Zora Health's experienced professionals. Disclaimer: A registration fee of S$25 applies during your first clinical visit for the blood test appointment. Any additional investigations (such as medical tests and procedures) and medication orders required during your visit(s) would be subject to additional charges as per the clinic’s prevailing rates. Please note that the duration of your review appointment, including the waiting time to see the doctor, consultation, and discharge by the nurses, may vary and is estimated to take approximately 2-3 hours. It is important to note that your appointments with the doctors may vary in timing or be rescheduled at the discretion of the clinic as the doctors are obstetricians and gynecologists who might have to attend to last-minute emergency deliveries or surgeries. We sincerely apologize for any inconvenience caused in advance during such occurrences.",
    descriptionHtml:
      '<h4 data-mce-fragment="1">Her Basic Fertility Test goes beyond a simple routine checkup to enlighten you on the state of your reproductive well-being.</h4><ul data-mce-fragment="1"><li class="listType">In-depth assessment of your ovarian reserve<br></li><li class="listType">Detects potential uterine or ovarian abnormalities for a holistic evaluation</li><li class="listType">Includes an ultrasound scan to identify fertility issues like ovarian cysts and endometriosis</li></ul><h4>Make time for an in-clinic visit to gain invaluable insights about your reproductive health and fertility levels. </h4>',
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
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
      ],
    },
    tags: ["Clinical Tests"],
    productType: "Fertility & Family Planning",
  },
  {
    id: "9342003413301",
    title: "Fertility Expert Support",
    description:
      "Connect with our Fertility Consultants for expert guidance on your fertility journey. Book personalised online consultations to learn more about fertility and hormonal health at your convenience with utmost discretion. Features Personalised Guidance: Receive actionable advice, tips, and other information tailored to your unique health needs so you can navigate your fertility journey with ease. Comprehensive Information: Gain detailed insights into fertility services and follow-up procedures to understand your options and achieve your health goals more quickly. No Referrals Needed: Skip the long queues at fertility clinics and hospitals by hopping on an online call with our Fertility Consultants anytime, anywhere. How to use Step 1: Book A Call Book an online call with one of our Fertility Consultants — choose a date and time that works best with your schedule. Step 2: Fertility Consultation Engage in a 30-minute consultation with your Fertility Consultant, who will provide detailed advice tailored to your specific needs and concerns. Step 3: Follow-Up Support After your initial call, attend as many follow-up calls as you need to address any further questions or concerns that may arise. Benefits Make Informed Decisions: Getting clarity on your fertility and hormonal health empowers you to choose what’s best for you on your own terms without being overwhelmed by online and offline information. Compassionate Support: Our Fertility Consultants pride themselves on providing a non-judgmental, safe space to help you ride the emotional highs and lows of trying to conceive or delaying conception. Full Discretion: Enjoy the privacy and confidentiality of online consultations, allowing you to discuss sensitive topics without compromising your personal information.",
    descriptionHtml:
      '<h4><span style="font-weight: 400;">Connect with our Fertility Consultants for expert guidance on your fertility journey. Book personalised online consultations to learn more about fertility and hormonal health at your convenience with utmost discretion.</span></h4>\n<p> </p>\n<h2 data-mce-fragment="1"><strong>Features</strong></h2>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>Personalised Guidance:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Receive actionable advice, tips, and other information tailored to your unique health needs so you can navigate your fertility journey with ease.</span>\n</h4>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>Comprehensive Information:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Gain detailed insights into fertility services and follow-up procedures to understand your options and achieve your health goals more quickly.</span>\n</h4>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>No Referrals Needed:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Skip the long queues at fertility clinics and hospitals by hopping on an online call with our Fertility Consultants anytime, anywhere.</span>\n</h4>\n<div data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<p><br></p>\n<h2><strong>How to use</strong></h2>\n</div>\n<h4><b>Step 1: Book A Call  </b></h4>\n<h4>\n<span style="font-weight: 400;" data-mce-style="font-weight: 400;">Book an online call with one of our Fertility Consultants — choose a date and time that works best with your schedule. </span><strong></strong>\n</h4>\n<h4><b>Step 2: Fertility Consultation </b></h4>\n<h4>\n<span style="font-weight: 400;" data-mce-style="font-weight: 400;">Engage in a 30-minute consultation with your Fertility Consultant, who will provide detailed advice tailored to your specific needs and concerns.</span><strong></strong>\n</h4>\n<h4><b>Step 3: Follow-Up Support </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">After your initial call, attend as many follow-up calls as you need to address any further questions or concerns that may arise.</span></h4>\n<h2>\n<strong></strong><br>\n</h2>\n<h2><strong>Benefits</strong></h2>\n<h4>\n<b>Make Informed Decisions:</b><span style="font-weight: 400;"> Getting clarity on your fertility and hormonal health empowers you to choose what’s best for you on your own terms without being overwhelmed by online and offline information. </span>\n</h4>\n<h4>\n<b>Compassionate Support:</b><span style="font-weight: 400;"> Our Fertility Consultants pride themselves on providing a non-judgmental, safe space to help you ride the emotional highs and lows of trying to conceive or delaying conception.</span>\n</h4>\n<h4>\n<b>Full Discretion:</b><span style="font-weight: 400;"> Enjoy the privacy and confidentiality of online consultations, allowing you to discuss sensitive topics without compromising your personal information.</span>\n</h4>',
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
            originalSrc: "https://cdn.shopify.com/s/files/1/0868/9152/8501/files/DiscoveryCalls.png?v=1713513983",
          },
        },
      ],
    },
    variants: {
      edges: [
        {
          node: {
            id: "gid://shopify/ProductVariant/48806264340789",
            title: "30 mins",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
      ],
    },
    tags: [],
    productType: "",
  },
  {
    id: "9310311252277",
    title: "Coaches",
    description:
      "Discover all-rounded support from the start to the end of your fertility journey with Zora Health's expert coaching services. From enhancing your mental and emotional well-being to working with birth doulas, benefit from custom-tailored guidance to get pregnant with ease. Features Personalized Coaching: One-on-one sessions with experienced coaches to answer all your pressing questions about getting pregnant. Integrated Approach: An integrated coaching service that marries conventional and alternative therapies to improve your chances of pregnancy. Get Access to All Specialists: Work with fertility-related specialists of all niches, whether it’s fertility coaches, mental health therapists, and birth doulas. How to use Step 1: Initial Assessment Your Fertility Coach will begin with a thorough health assessment to understand your individual needs, concerns, and goals. Step 2: Customized Plan Your dedicated Coach will develop a personalized plan designed to address your specific fertility challenges and aspirations. Step 3: Ongoing Support Engage in regular coaching sessions with experts of different niches to ensure you’re on the right track to getting pregnant. Benefits Conceive With Confidence: Navigate the ups and downs of getting pregnant with the dedicated support of your Fertility Coach to reach your end goal more quickly. Compassionate Expert Support: Your fertility coach will handhold you throughout your fertility journey, providing a safe, non-judgmental space because we know how challenging getting pregnant can be. Tailored Guidance For All: Whether you’re TTC naturally or undergoing IVF, receive tailored support from our experienced coaches. Holistic Fertility Coaching: Our approach holistically addresses physical, emotional, and mental aspects to create a multi-faceted fertility roadmap for you.",
    descriptionHtml:
      '<h4 data-mce-fragment="1"><span data-mce-fragment="1" style="font-weight: 400;" data-mce-style="font-weight: 400;">Discover all-rounded support from the start to the end of your fertility journey with Zora Health\'s expert coaching services. </span></h4>\n<h4 data-mce-fragment="1"><span data-mce-fragment="1" style="font-weight: 400;" data-mce-style="font-weight: 400;">From enhancing your mental and emotional well-being to working with birth doulas, benefit from custom-tailored guidance to get pregnant with ease.</span></h4>\n<p> </p>\n<h2 data-mce-fragment="1" style="text-align: left;"><strong>Features</strong></h2>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>Personalized Coaching:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> One-on-one sessions with experienced coaches to answer all your pressing questions about getting pregnant.</span>\n</h4>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>Integrated Approach:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> An integrated coaching service that marries conventional and alternative therapies to improve your chances of pregnancy. </span>\n</h4>\n<h4 data-mce-fragment="1">\n<b>Get Access to All Specialists:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Work with fertility-related specialists of all niches, whether it’s fertility coaches, mental health therapists, and birth doulas.</span>\n</h4>\n<p data-mce-fragment="1"><br></p>\n<h2 data-mce-fragment="1"><strong>How to use</strong></h2>\n<h4><b>Step 1: Initial Assessment</b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Your Fertility Coach will begin with a thorough health assessment to understand your individual needs, concerns, and goals.</span></h4>\n<h4><b>Step 2: Customized Plan </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Your dedicated Coach will develop a personalized plan designed to address your specific fertility challenges and aspirations.</span></h4>\n<h4><b>Step 3: Ongoing Support </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Engage in regular coaching sessions with experts of different niches to ensure you’re on the right track to getting pregnant.</span></h4>\n<p><br></p>\n<h2><strong>Benefits</strong></h2>\n<h4>\n<b>Conceive With Confidence:</b><span style="font-weight: 400;"> Navigate the ups and downs of getting pregnant with the dedicated support of your Fertility Coach to reach your end goal more quickly. </span>\n</h4>\n<h4>\n<b>Compassionate Expert Support:</b><span style="font-weight: 400;"> Your fertility coach will handhold you throughout your fertility journey, providing a safe, non-judgmental space because we know how challenging getting pregnant can be. </span>\n</h4>\n<h4>\n<b>Tailored Guidance For All:</b><span style="font-weight: 400;"> Whether you’re TTC naturally or undergoing IVF, receive tailored support from our experienced coaches. </span>\n</h4>\n<h4>\n<b>Holistic Fertility Coaching:</b><span style="font-weight: 400;"> Our approach holistically addresses physical, emotional, and mental aspects to create a multi-faceted fertility roadmap for you. </span>\n</h4>',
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
            originalSrc: "https://cdn.shopify.com/s/files/1/0868/9152/8501/files/Coaches.png?v=1713512163",
          },
        },
      ],
    },
    variants: {
      edges: [
        {
          node: {
            id: "gid://shopify/ProductVariant/49022188650805",
            title: "Mental Health",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
        {
          node: {
            id: "gid://shopify/ProductVariant/49022188683573",
            title: "Fertility Health",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
        {
          node: {
            id: "gid://shopify/ProductVariant/49022188716341",
            title: "Nutritional Health",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
        {
          node: {
            id: "gid://shopify/ProductVariant/49022188749109",
            title: "Doulas",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
      ],
    },
    tags: [],
    productType: "Fertility & Family Planning",
  },
  {
    id: "9305122603317",
    title: "His Fertility Test",
    description:
      "His Fertility Test is a discreet and highly accurate at-home sperm test kit that analyses your semen health within a few minutes. Discover the details about your sperm count, motility, and morphology without going down to the clinic or hospital, so you can plan the next course of action when trying to conceive with your partner. Approved by Singapore’s Health Sciences Authority (HSA). Features Semen Analysis: By detecting specific protein 10 (SP-10) in human semen, His Fertility Test analyses your sperm count, sperm motility (movement), and sperm morphology (appearance) to give you an accurate overview of your fertility status. Designed For At-Home Usage: This easy-to-use, non-invasive sperm test kit is meant to be used at home without requiring a visit to the clinic or assistance from medical professionals. Get Results Within Minutes: Instead of waiting for a few business days for a clinic to send you a fertility report, you can get highly accurate results within a few minutes of using our at-home sperm test kit. How to use Step 1: Pre-Test Preparations Before beginning the test, it's important to abstain from any sexual activity for a period of 3 to 7 days. This ensures that the specimen's quality is optimal for an accurate assessment of sperm concentration. Step 2: Collect the Semen Collect the semen in the collection cup provided, taking care to avoid contamination. Step 3: Prepare The Sample Gently shake the collected semen and leave the cup to stand at room temperature for 1 hour until it liquefies. Avoid using it if it has been more than 12 hours. Remove the test cassette from its foil pouch and place it horizontally on a flat surface. Then, draw 0.1ml of semen into the semen transfer device and release it in the vial of sample dilution buffer provided. Turn the vial upside down 5-10 times to ensure the semen sample and test solution are mixed well. Step 4: Test The Semen Hold the diluted solution upright and open the cap of the specimen collection tube. Invert to release 2 full drops of the mixture into the specimen well of the test cassette. Make sure there are no air bubbles present. Step 5: Read The Results Wait for 5 minutes before reading the results. Avoid interpreting the test results after 10 minutes or more have passed. For an accurate interpretation of your semen analysis results, kindly follow the instructional pamphlet that comes with the test kit or seek advice from a licensed medical professional. Benefits Privacy Guaranteed: Our at-home sperm test kit offers you full confidentiality of your personal details in the privacy of your own home that isn’t possible within a clinical setting. Time-Saving Convenience: Instead of inconvenient in-clinic visits and long wait times, get the clarity you need in just a few minutes. Accessible For Everyone: No matter your age or location, you can test your sperm health with our at-home sperm test kit that’s available to everyone, no doctor’s prescription or referral needed.",
    descriptionHtml:
      '<h4 data-mce-fragment="1"><span style="font-weight: 400;" data-mce-style="font-weight: 400;">His Fertility Test is a discreet and highly accurate at-home sperm test kit that analyses your semen health within a few minutes. Discover the details about your sperm count, motility, and morphology without going down to the clinic or hospital, so you can plan the next course of action when trying to conceive with your partner. Approved by Singapore’s Health Sciences Authority (HSA).</span></h4>\n<p data-mce-fragment="1"><br></p>\n<h2 data-mce-fragment="1">\n<strong>Features</strong><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"></span>\n</h2>\n<h4 data-mce-style="padding-left: 40px;"><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"><b>Semen Analysis:</b> By detecting specific protein 10 (SP-10) in human semen, His Fertility Test analyses your sperm count, sperm motility (movement), and sperm morphology (appearance) to give you an accurate overview of your fertility status.</span></h4>\n<h4 data-mce-style="padding-left: 40px;">\n<b>Designed For At-Home Usage:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> This easy-to-use, non-invasive sperm test kit is meant to be used at home without requiring a visit to the clinic or assistance from medical professionals.</span>\n</h4>\n<h4 data-mce-style="padding-left: 40px;">\n<b>Get Results Within Minutes:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Instead of waiting for a few business days for a clinic to send you a fertility report, you can get highly accurate results within a few minutes of using our at-home sperm test kit.</span>\n</h4>\n<p><br></p>\n<h2>\n<strong>How to use</strong><br>\n</h2>\n<h4><b>Step 1: Pre-Test Preparations </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Before beginning the test, it\'s important to abstain from any sexual activity for a period of 3 to 7 days. This ensures that the specimen\'s quality is optimal for an accurate assessment of sperm concentration.</span></h4>\n<h4><b>Step 2: Collect the Semen </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Collect the semen in the collection cup provided, taking care to avoid contamination. </span></h4>\n<h4><b>Step 3: Prepare The Sample </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Gently shake the collected semen and leave the cup to stand at room temperature for 1 hour until it liquefies. Avoid using it if it has been more than 12 hours.</span></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Remove the test cassette from its foil pouch and place it horizontally on a flat surface. Then, draw 0.1ml of semen into the semen transfer device and release it in the vial of sample dilution buffer provided. Turn the vial upside down 5-10 times to ensure the semen sample and test solution are mixed well. </span></h4>\n<h4><b>Step 4: Test The Semen</b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Hold the diluted solution upright and open the cap of the specimen collection tube. Invert to release 2 full drops of the mixture into the specimen well of the test cassette. Make sure there are no air bubbles present. </span></h4>\n<h4><b>Step 5: Read The Results </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Wait for 5 minutes before reading the results. Avoid interpreting the test results after 10 minutes or more have passed. </span></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">For an accurate interpretation of your semen analysis results, kindly follow the instructional pamphlet that comes with the test kit or seek advice from a licensed medical professional.</span></h4>\n<p><br></p>\n<h2><strong>Benefits</strong></h2>\n<h4>\n<b data-mce-fragment="1">Privacy Guaranteed:</b><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"> Our at-home sperm test kit offers you full confidentiality of your personal details in the privacy of your own home that isn’t possible within a clinical setting.</span>\n</h4>\n<h4>\n<span style="font-weight: 400;" data-mce-style="font-weight: 400;"><b>Time-Saving Convenience:</b> Instead of inconvenient in-clinic visits and long wait times, get the clarity you need in just a few minutes.</span><span style="font-weight: 400;" data-mce-style="font-weight: 400;"></span>\n</h4>\n<h4>\n<b>Accessible For Everyone:</b><span style="font-weight: 400;"> No matter your age or location, you can test your sperm health with our at-home sperm test kit that’s available to everyone, no doctor’s prescription or referral needed.</span>\n</h4>\n<div><br></div>',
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
            originalSrc:
              "https://cdn.shopify.com/s/files/1/0868/9152/8501/files/MaleFertilityRapidTest_d4e0186f-1acb-415a-8c30-737791440d7e.png?v=1723096256",
          },
        },
      ],
    },
    variants: {
      edges: [
        {
          node: {
            id: "gid://shopify/ProductVariant/48623555150133",
            title: "Default Title",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
      ],
    },
    tags: ["Physical", "Self Test Kits"],
    productType: "Fertility & Family Planning",
  },
];

export const mock_products_cart = [
  {
    id: "9305122603317",
    title: "His Fertility Test",
    description:
      "His Fertility Test is a discreet and highly accurate at-home sperm test kit that analyses your semen health within a few minutes. Discover the details about your sperm count, motility, and morphology without going down to the clinic or hospital, so you can plan the next course of action when trying to conceive with your partner. Approved by Singapore’s Health Sciences Authority (HSA). Features Semen Analysis: By detecting specific protein 10 (SP-10) in human semen, His Fertility Test analyses your sperm count, sperm motility (movement), and sperm morphology (appearance) to give you an accurate overview of your fertility status. Designed For At-Home Usage: This easy-to-use, non-invasive sperm test kit is meant to be used at home without requiring a visit to the clinic or assistance from medical professionals. Get Results Within Minutes: Instead of waiting for a few business days for a clinic to send you a fertility report, you can get highly accurate results within a few minutes of using our at-home sperm test kit. How to use Step 1: Pre-Test Preparations Before beginning the test, it's important to abstain from any sexual activity for a period of 3 to 7 days. This ensures that the specimen's quality is optimal for an accurate assessment of sperm concentration. Step 2: Collect the Semen Collect the semen in the collection cup provided, taking care to avoid contamination. Step 3: Prepare The Sample Gently shake the collected semen and leave the cup to stand at room temperature for 1 hour until it liquefies. Avoid using it if it has been more than 12 hours. Remove the test cassette from its foil pouch and place it horizontally on a flat surface. Then, draw 0.1ml of semen into the semen transfer device and release it in the vial of sample dilution buffer provided. Turn the vial upside down 5-10 times to ensure the semen sample and test solution are mixed well. Step 4: Test The Semen Hold the diluted solution upright and open the cap of the specimen collection tube. Invert to release 2 full drops of the mixture into the specimen well of the test cassette. Make sure there are no air bubbles present. Step 5: Read The Results Wait for 5 minutes before reading the results. Avoid interpreting the test results after 10 minutes or more have passed. For an accurate interpretation of your semen analysis results, kindly follow the instructional pamphlet that comes with the test kit or seek advice from a licensed medical professional. Benefits Privacy Guaranteed: Our at-home sperm test kit offers you full confidentiality of your personal details in the privacy of your own home that isn’t possible within a clinical setting. Time-Saving Convenience: Instead of inconvenient in-clinic visits and long wait times, get the clarity you need in just a few minutes. Accessible For Everyone: No matter your age or location, you can test your sperm health with our at-home sperm test kit that’s available to everyone, no doctor’s prescription or referral needed.",
    descriptionHtml:
      '<h4 data-mce-fragment="1"><span style="font-weight: 400;" data-mce-style="font-weight: 400;">His Fertility Test is a discreet and highly accurate at-home sperm test kit that analyses your semen health within a few minutes. Discover the details about your sperm count, motility, and morphology without going down to the clinic or hospital, so you can plan the next course of action when trying to conceive with your partner. Approved by Singapore’s Health Sciences Authority (HSA).</span></h4>\n<p data-mce-fragment="1"><br></p>\n<h2 data-mce-fragment="1">\n<strong>Features</strong><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"></span>\n</h2>\n<h4 data-mce-style="padding-left: 40px;"><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"><b>Semen Analysis:</b> By detecting specific protein 10 (SP-10) in human semen, His Fertility Test analyses your sperm count, sperm motility (movement), and sperm morphology (appearance) to give you an accurate overview of your fertility status.</span></h4>\n<h4 data-mce-style="padding-left: 40px;">\n<b>Designed For At-Home Usage:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> This easy-to-use, non-invasive sperm test kit is meant to be used at home without requiring a visit to the clinic or assistance from medical professionals.</span>\n</h4>\n<h4 data-mce-style="padding-left: 40px;">\n<b>Get Results Within Minutes:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Instead of waiting for a few business days for a clinic to send you a fertility report, you can get highly accurate results within a few minutes of using our at-home sperm test kit.</span>\n</h4>\n<p><br></p>\n<h2>\n<strong>How to use</strong><br>\n</h2>\n<h4><b>Step 1: Pre-Test Preparations </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Before beginning the test, it\'s important to abstain from any sexual activity for a period of 3 to 7 days. This ensures that the specimen\'s quality is optimal for an accurate assessment of sperm concentration.</span></h4>\n<h4><b>Step 2: Collect the Semen </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Collect the semen in the collection cup provided, taking care to avoid contamination. </span></h4>\n<h4><b>Step 3: Prepare The Sample </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Gently shake the collected semen and leave the cup to stand at room temperature for 1 hour until it liquefies. Avoid using it if it has been more than 12 hours.</span></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Remove the test cassette from its foil pouch and place it horizontally on a flat surface. Then, draw 0.1ml of semen into the semen transfer device and release it in the vial of sample dilution buffer provided. Turn the vial upside down 5-10 times to ensure the semen sample and test solution are mixed well. </span></h4>\n<h4><b>Step 4: Test The Semen</b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Hold the diluted solution upright and open the cap of the specimen collection tube. Invert to release 2 full drops of the mixture into the specimen well of the test cassette. Make sure there are no air bubbles present. </span></h4>\n<h4><b>Step 5: Read The Results </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Wait for 5 minutes before reading the results. Avoid interpreting the test results after 10 minutes or more have passed. </span></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">For an accurate interpretation of your semen analysis results, kindly follow the instructional pamphlet that comes with the test kit or seek advice from a licensed medical professional.</span></h4>\n<p><br></p>\n<h2><strong>Benefits</strong></h2>\n<h4>\n<b data-mce-fragment="1">Privacy Guaranteed:</b><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"> Our at-home sperm test kit offers you full confidentiality of your personal details in the privacy of your own home that isn’t possible within a clinical setting.</span>\n</h4>\n<h4>\n<span style="font-weight: 400;" data-mce-style="font-weight: 400;"><b>Time-Saving Convenience:</b> Instead of inconvenient in-clinic visits and long wait times, get the clarity you need in just a few minutes.</span><span style="font-weight: 400;" data-mce-style="font-weight: 400;"></span>\n</h4>\n<h4>\n<b>Accessible For Everyone:</b><span style="font-weight: 400;"> No matter your age or location, you can test your sperm health with our at-home sperm test kit that’s available to everyone, no doctor’s prescription or referral needed.</span>\n</h4>\n<div><br></div>',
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
            originalSrc:
              "https://cdn.shopify.com/s/files/1/0868/9152/8501/files/MaleFertilityRapidTest_d4e0186f-1acb-415a-8c30-737791440d7e.png?v=1723096256",
          },
        },
      ],
    },
    variants: {
      edges: [
        {
          node: {
            id: "gid://shopify/ProductVariant/48623555150133",
            title: "Default Title",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
      ],
    },
    tags: ["Physical", "Self Test Kits"],
    productType: "Fertility & Family Planning",
  },
  {
    id: "9421251674421",
    title: "Her Pregnancy Test",
    description:
      "Her Pregnancy Test provides quick, reliable, and highly accurate results for early pregnancy detection. It analyses the amount of human chorionic gonadotropin (hCG) hormone secreted in the urine, a clear indicator of pregnancy. Rest assured that our pregnancy test kit is approved by Singapore’s Health Sciences Authority (HSA) and the U.S. Food and Drug Administration (FDA). Features Quick 3-Minute Results: Get accurate pregnancy test results in 3 minutes or less, providing clarity and reassurance when you need them most. User-Friendly Design: With clear instructions and intuitive features, our test kit is easy for anyone to use in the comfort of their home. HSA & FDA-Approved: This pregnancy test's reliability and safety standards meet the stringent regulatory criteria established by leading health authorities worldwide. How to use Step 1: Unwrap The Test Kit Take out the test device from its foil packaging and remove the cap to expose its absorbent tip. Ensure the exposed absorbent tip faces downwards and the device is used within an hour and with the first morning pee. Step 2: Collect The Urine Sample Urinate only on the absorbent tip of the test device until it's completely wet. Afterwards, replace the device’s cap and lay it on a flat surface with the windows facing upwards. Step 3: Read The Results Wait for 5 minutes before reading the results. Avoid interpreting the test results after 5 minutes or more have passed. For an accurate interpretation of your test results, kindly follow the instructional pamphlet that comes with the test kit or seek advice from a licensed medical professional. Benefits Convenient Home Testing: Experience the ease of confirming your pregnancy status in the privacy of your own home, eliminating the need for in-clinic visits and medical reports. No More Guesswork: With >99.0% accuracy, this test kit clarifies any doubts you might have as early as the first day you have missed your period. Affordable Pregnancy Testing: Enjoy reliable results at highly reasonable costs without sacrificing the test accuracy.",
    descriptionHtml:
      '<h4><span style="font-weight: 400;">Her Pregnancy Test provides quick, reliable, and highly accurate results for early pregnancy detection. It analyses the amount of human chorionic gonadotropin (hCG) hormone secreted in the urine, a clear indicator of pregnancy. Rest assured that our pregnancy test kit is approved by Singapore’s Health Sciences Authority (HSA) and the U.S. Food and Drug Administration (FDA). </span></h4>\n<p data-mce-fragment="1"><br data-mce-fragment="1"></p>\n<h2 data-mce-fragment="1">\n<strong data-mce-fragment="1">Features</strong><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"></span>\n</h2>\n<h4>\n<b data-mce-fragment="1">Quick 3-Minute Results:</b><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"> Get accurate pregnancy test results in 3 minutes or less, providing clarity and reassurance when you need them most. </span><br>\n</h4>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>User-Friendly Design:</b><span style="font-weight: 400;"> With clear instructions and intuitive features, our test kit is easy for anyone to use in the comfort of their home. </span>\n</h4>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>HSA &amp; FDA-Approved:</b><span style="font-weight: 400;"> This pregnancy test\'s reliability and safety standards meet the stringent regulatory criteria established by leading health authorities worldwide.</span>\n</h4>\n<p data-mce-fragment="1"><br data-mce-fragment="1"></p>\n<h2 data-mce-fragment="1">\n<strong data-mce-fragment="1">How to use</strong><br data-mce-fragment="1">\n</h2>\n<h4><b>Step 1: Unwrap The Test Kit </b></h4>\n<h4>\n<span style="font-weight: 400;">Take out the test device from its foil packaging and remove the cap to expose its absorbent tip. Ensure the exposed absorbent tip faces downwards and the device is used within an hour and </span><b>with the first morning pee</b><span style="font-weight: 400;">. </span>\n</h4>\n<h4><b>Step 2: Collect The Urine Sample </b></h4>\n<h4><span style="font-weight: 400;">Urinate only on the absorbent tip of the test device until it\'s completely wet. Afterwards, replace the device’s cap and lay it on a flat surface with the windows facing upwards. </span></h4>\n<h4><b>Step 3: Read The Results </b></h4>\n<h4><span style="font-weight: 400;">Wait for 5 minutes before reading the results. Avoid interpreting the test results after 5 minutes or more have passed.</span></h4>\n<h4><span style="font-weight: 400;">For an accurate interpretation of your test results, kindly follow the instructional pamphlet that comes with the test kit or seek advice from a licensed medical professional. </span></h4>\n<p data-mce-fragment="1"><br data-mce-fragment="1"></p>\n<h2 data-mce-fragment="1"><strong data-mce-fragment="1">Benefits</strong></h2>\n<h4>\n<b data-mce-fragment="1">Convenient Home Testing:</b><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"> Experience the ease of confirming your pregnancy status in the privacy of your own home, eliminating the need for in-clinic visits and medical reports.</span>\n</h4>\n<h4>\n<b data-mce-fragment="1">No More Guesswork:</b><span style="font-weight: 400;" data-mce-fragment="1" data-mce-style="font-weight: 400;"> With &gt;99.0% accuracy, this test kit clarifies any doubts you might have as early as the first day you have missed your period.</span>\n</h4>\n<h4 data-mce-fragment="1">\n<b>Affordable Pregnancy Testing:</b><span style="font-weight: 400;"> Enjoy reliable results at highly reasonable costs without sacrificing the test accuracy.</span>\n</h4>\n<p><br></p>',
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
            originalSrc:
              "https://cdn.shopify.com/s/files/1/0868/9152/8501/files/HCGPregnancyRapidTest_a4dff161-c5db-4d2f-8471-03befc012493.png?v=1723096234",
          },
        },
      ],
    },
    variants: {
      edges: [
        {
          node: {
            id: "gid://shopify/ProductVariant/48989304193333",
            title: "1 Only",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
        {
          node: {
            id: "gid://shopify/ProductVariant/48989304226101",
            title: "Bundle of 3",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
        {
          node: {
            id: "gid://shopify/ProductVariant/48989304258869",
            title: "Bundle of 6",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
      ],
    },
    tags: ["Physical", "Self Test Kits"],
    productType: "Fertility & Family Planning",
  },
];

export const mock_services_cart = [
  {
    id: "9342003413301",
    title: "Fertility Expert Support",
    description:
      "Connect with our Fertility Consultants for expert guidance on your fertility journey. Book personalised online consultations to learn more about fertility and hormonal health at your convenience with utmost discretion. Features Personalised Guidance: Receive actionable advice, tips, and other information tailored to your unique health needs so you can navigate your fertility journey with ease. Comprehensive Information: Gain detailed insights into fertility services and follow-up procedures to understand your options and achieve your health goals more quickly. No Referrals Needed: Skip the long queues at fertility clinics and hospitals by hopping on an online call with our Fertility Consultants anytime, anywhere. How to use Step 1: Book A Call Book an online call with one of our Fertility Consultants — choose a date and time that works best with your schedule. Step 2: Fertility Consultation Engage in a 30-minute consultation with your Fertility Consultant, who will provide detailed advice tailored to your specific needs and concerns. Step 3: Follow-Up Support After your initial call, attend as many follow-up calls as you need to address any further questions or concerns that may arise. Benefits Make Informed Decisions: Getting clarity on your fertility and hormonal health empowers you to choose what’s best for you on your own terms without being overwhelmed by online and offline information. Compassionate Support: Our Fertility Consultants pride themselves on providing a non-judgmental, safe space to help you ride the emotional highs and lows of trying to conceive or delaying conception. Full Discretion: Enjoy the privacy and confidentiality of online consultations, allowing you to discuss sensitive topics without compromising your personal information.",
    descriptionHtml:
      '<h4><span style="font-weight: 400;">Connect with our Fertility Consultants for expert guidance on your fertility journey. Book personalised online consultations to learn more about fertility and hormonal health at your convenience with utmost discretion.</span></h4>\n<p> </p>\n<h2 data-mce-fragment="1"><strong>Features</strong></h2>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>Personalised Guidance:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Receive actionable advice, tips, and other information tailored to your unique health needs so you can navigate your fertility journey with ease.</span>\n</h4>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>Comprehensive Information:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Gain detailed insights into fertility services and follow-up procedures to understand your options and achieve your health goals more quickly.</span>\n</h4>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>No Referrals Needed:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Skip the long queues at fertility clinics and hospitals by hopping on an online call with our Fertility Consultants anytime, anywhere.</span>\n</h4>\n<div data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<p><br></p>\n<h2><strong>How to use</strong></h2>\n</div>\n<h4><b>Step 1: Book A Call  </b></h4>\n<h4>\n<span style="font-weight: 400;" data-mce-style="font-weight: 400;">Book an online call with one of our Fertility Consultants — choose a date and time that works best with your schedule. </span><strong></strong>\n</h4>\n<h4><b>Step 2: Fertility Consultation </b></h4>\n<h4>\n<span style="font-weight: 400;" data-mce-style="font-weight: 400;">Engage in a 30-minute consultation with your Fertility Consultant, who will provide detailed advice tailored to your specific needs and concerns.</span><strong></strong>\n</h4>\n<h4><b>Step 3: Follow-Up Support </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">After your initial call, attend as many follow-up calls as you need to address any further questions or concerns that may arise.</span></h4>\n<h2>\n<strong></strong><br>\n</h2>\n<h2><strong>Benefits</strong></h2>\n<h4>\n<b>Make Informed Decisions:</b><span style="font-weight: 400;"> Getting clarity on your fertility and hormonal health empowers you to choose what’s best for you on your own terms without being overwhelmed by online and offline information. </span>\n</h4>\n<h4>\n<b>Compassionate Support:</b><span style="font-weight: 400;"> Our Fertility Consultants pride themselves on providing a non-judgmental, safe space to help you ride the emotional highs and lows of trying to conceive or delaying conception.</span>\n</h4>\n<h4>\n<b>Full Discretion:</b><span style="font-weight: 400;"> Enjoy the privacy and confidentiality of online consultations, allowing you to discuss sensitive topics without compromising your personal information.</span>\n</h4>',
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
            originalSrc: "https://cdn.shopify.com/s/files/1/0868/9152/8501/files/DiscoveryCalls.png?v=1713513983",
          },
        },
      ],
    },
    variants: {
      edges: [
        {
          node: {
            id: "gid://shopify/ProductVariant/48806264340789",
            title: "30 mins",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
      ],
    },
    tags: [],
    productType: "",
  },
  {
    id: "9310311252277",
    title: "Coaches",
    description:
      "Discover all-rounded support from the start to the end of your fertility journey with Zora Health's expert coaching services. From enhancing your mental and emotional well-being to working with birth doulas, benefit from custom-tailored guidance to get pregnant with ease. Features Personalized Coaching: One-on-one sessions with experienced coaches to answer all your pressing questions about getting pregnant. Integrated Approach: An integrated coaching service that marries conventional and alternative therapies to improve your chances of pregnancy. Get Access to All Specialists: Work with fertility-related specialists of all niches, whether it’s fertility coaches, mental health therapists, and birth doulas. How to use Step 1: Initial Assessment Your Fertility Coach will begin with a thorough health assessment to understand your individual needs, concerns, and goals. Step 2: Customized Plan Your dedicated Coach will develop a personalized plan designed to address your specific fertility challenges and aspirations. Step 3: Ongoing Support Engage in regular coaching sessions with experts of different niches to ensure you’re on the right track to getting pregnant. Benefits Conceive With Confidence: Navigate the ups and downs of getting pregnant with the dedicated support of your Fertility Coach to reach your end goal more quickly. Compassionate Expert Support: Your fertility coach will handhold you throughout your fertility journey, providing a safe, non-judgmental space because we know how challenging getting pregnant can be. Tailored Guidance For All: Whether you’re TTC naturally or undergoing IVF, receive tailored support from our experienced coaches. Holistic Fertility Coaching: Our approach holistically addresses physical, emotional, and mental aspects to create a multi-faceted fertility roadmap for you.",
    descriptionHtml:
      '<h4 data-mce-fragment="1"><span data-mce-fragment="1" style="font-weight: 400;" data-mce-style="font-weight: 400;">Discover all-rounded support from the start to the end of your fertility journey with Zora Health\'s expert coaching services. </span></h4>\n<h4 data-mce-fragment="1"><span data-mce-fragment="1" style="font-weight: 400;" data-mce-style="font-weight: 400;">From enhancing your mental and emotional well-being to working with birth doulas, benefit from custom-tailored guidance to get pregnant with ease.</span></h4>\n<p> </p>\n<h2 data-mce-fragment="1" style="text-align: left;"><strong>Features</strong></h2>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>Personalized Coaching:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> One-on-one sessions with experienced coaches to answer all your pressing questions about getting pregnant.</span>\n</h4>\n<h4 data-mce-fragment="1" data-mce-style="padding-left: 40px;">\n<b>Integrated Approach:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> An integrated coaching service that marries conventional and alternative therapies to improve your chances of pregnancy. </span>\n</h4>\n<h4 data-mce-fragment="1">\n<b>Get Access to All Specialists:</b><span style="font-weight: 400;" data-mce-style="font-weight: 400;"> Work with fertility-related specialists of all niches, whether it’s fertility coaches, mental health therapists, and birth doulas.</span>\n</h4>\n<p data-mce-fragment="1"><br></p>\n<h2 data-mce-fragment="1"><strong>How to use</strong></h2>\n<h4><b>Step 1: Initial Assessment</b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Your Fertility Coach will begin with a thorough health assessment to understand your individual needs, concerns, and goals.</span></h4>\n<h4><b>Step 2: Customized Plan </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Your dedicated Coach will develop a personalized plan designed to address your specific fertility challenges and aspirations.</span></h4>\n<h4><b>Step 3: Ongoing Support </b></h4>\n<h4><span style="font-weight: 400;" data-mce-style="font-weight: 400;">Engage in regular coaching sessions with experts of different niches to ensure you’re on the right track to getting pregnant.</span></h4>\n<p><br></p>\n<h2><strong>Benefits</strong></h2>\n<h4>\n<b>Conceive With Confidence:</b><span style="font-weight: 400;"> Navigate the ups and downs of getting pregnant with the dedicated support of your Fertility Coach to reach your end goal more quickly. </span>\n</h4>\n<h4>\n<b>Compassionate Expert Support:</b><span style="font-weight: 400;"> Your fertility coach will handhold you throughout your fertility journey, providing a safe, non-judgmental space because we know how challenging getting pregnant can be. </span>\n</h4>\n<h4>\n<b>Tailored Guidance For All:</b><span style="font-weight: 400;"> Whether you’re TTC naturally or undergoing IVF, receive tailored support from our experienced coaches. </span>\n</h4>\n<h4>\n<b>Holistic Fertility Coaching:</b><span style="font-weight: 400;"> Our approach holistically addresses physical, emotional, and mental aspects to create a multi-faceted fertility roadmap for you. </span>\n</h4>',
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
            originalSrc: "https://cdn.shopify.com/s/files/1/0868/9152/8501/files/Coaches.png?v=1713512163",
          },
        },
      ],
    },
    variants: {
      edges: [
        {
          node: {
            id: "gid://shopify/ProductVariant/49022188650805",
            title: "Mental Health",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
        {
          node: {
            id: "gid://shopify/ProductVariant/49022188683573",
            title: "Fertility Health",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
        {
          node: {
            id: "gid://shopify/ProductVariant/49022188716341",
            title: "Nutritional Health",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
        {
          node: {
            id: "gid://shopify/ProductVariant/49022188749109",
            title: "Doulas",
            priceV2: {
              amount: {
                original_price: "220",
                discounted_price: "198",
                discount: "10",
              },
              currencyCode: "SGD",
            },
          },
        },
      ],
    },
    tags: [],
    productType: "Fertility & Family Planning",
  },
];
