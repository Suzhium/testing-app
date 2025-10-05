import { TEST_FERTILITY } from "@/app/diagnostic-tests/[categoryId]/constants/fertility";
import { TEST_MENOPAUSE } from "@/app/diagnostic-tests/[categoryId]/constants/menopause";
import { Text } from "@/components/ui/text";
import { TTestCategory, TTestCategoryValues } from "@/types/diagnostic-tests";

export const TEST_FAQS = [
  {
    question: "Terms and Conditions",
    answer: (
      <Text as="ul" className="list-disc list-outside space-y-2 pl-5">
        <li>
          Appointments for health services purchased online must be scheduled and fulfilled within three (3) months from the date of purchase. Failure
          to do so may result in the forfeiture of the service, with no eligibility for a refund.
        </li>
        <li>Zora Health reserves the right to update service information, including fees, without prior notice.</li>
        <li>By booking, you agree to Zora Health's Terms and Conditions and Privacy Policy.</li>
      </Text>
    ),
  },
  {
    question: "Cancellation and Refund Policy",
    answer: (
      <div className="space-y-6">
        <div className="space-y-2">
          <Text>Zora Health does not accept cancellations or refunds except under the following circumstances:</Text>

          <Text as="ul" className="list-disc list-outside space-y-2 pl-5">
            <li>The patient is medically unable to complete the service.</li>
            <li>System errors result in duplicate orders or order errors.</li>
            <li>Zora Health is unable to provide the purchased service.</li>
            <li>Cancellation requests must be made within 7 days of purchase and at least 3 days before the scheduled appointment.</li>
            <li>Once the service has commenced, cancellations or refunds will not be allowed except in special cases.</li>
            <li>Cancellations due to a change of mind are not permitted.</li>
          </Text>
        </div>

        <Text>We appreciate your understanding of our cancellation and refund policy.</Text>
      </div>
    ),
  },
  {
    question: "Disclaimers",
    answer: (
      <Text as="ul" className="list-disc list-outside space-y-2 pl-6">
        <li>
          These clinical tests, treatments or services are conducted by Zora Health's partner clinics. Clients acknowledge that Zora Health operates
          as a separate entity from its partner clinics and healthcare providers.
        </li>
        <li>
          Zora Health does not provide medical advice or diagnoses, including any communications through its Care Advocates or other representatives.
        </li>
        <li>
          Any medical advice or diagnosis given by partner clinics is the sole responsibility of those clinics and does not constitute advice or
          diagnosis from Zora Health.
        </li>
        <li>Zora Health is not liable for any medical advice, diagnoses, or treatments provided by its partner clinics.</li>
        <li>
          Registration fees, medication orders, and additional investigations may incur additional charges according to the clinic's prevailing rates.
        </li>
        <li>
          Appointment timings may vary or be rescheduled at the discretion of the partner clinic due to emergencies such as last-minute deliveries or
          surgeries. We apologise for any inconvenience caused in such instances.
        </li>
      </Text>
    ),
  },
];

export const TESTS: Record<TTestCategory, TTestCategoryValues> = {
  fertility: TEST_FERTILITY,
  menopause: TEST_MENOPAUSE,
};

export const HOW_IT_WORKS_CONTENT: Array<{ title: string; description: string; imagePath: string }> = [
  {
    title: "Book Online",
    description: "Choose a time that works best for you",
    imagePath: "/images/il-test-how-it-works-1.webp",
  },
  {
    title: "Visit the Lab",
    description: "A quick blood draw at your selected clinic.",
    imagePath: "/images/il-test-how-it-works-2.webp",
  },
  {
    title: "Get Your Results",
    description: "Receive results within 3-5 working days.",
    imagePath: "/images/il-test-how-it-works-3.webp",
  },
  {
    title: "Understand Your Report",
    description: "We'll break down your results clearly, so you know exactly what it means",
    imagePath: "/images/il-test-how-it-works-4.webp",
  },
];
