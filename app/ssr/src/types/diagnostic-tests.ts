import { TPrice } from "@/types/locale";
import { ReactNode } from "react";

export type TTestCategory = "fertility" | "menopause";

export type TTestCategoryValues = {
  label: string;
  title: string;
  subtitle: string;
  description: string;
  intro: {
    title: string;
    subtitle: string;
    description: string;
    description2?: string;
  };
  whyMatterItems: Array<{ icon: string; text: string }>;
  followUpCta: TTestFollowUpCta;
  tests: Array<TTest>;
};

export type TTestAssessmentFertility = "amh" | "tsh_t4" | "fsh" | "lh" | "e2" | "prolactin" | "testosterone" | "semen_analysis";

export type TTestAssessmentMenopause =
  | "fsh"
  | "lh"
  | "e2"
  | "glucose"
  | "hba1c"
  | "insluin"
  | "total_cholesterol"
  | "hdl_ldl_cholesterol"
  | "cholesterol_hdl_ratio"
  | "triglycerides"
  | "apolipoprotein_a1"
  | "apolipoprotein_b"
  | "c_reactive_protein";

export type TTestAssessment = TTestAssessmentFertility | TTestAssessmentMenopause;

export type TTestAssessmentDetail = { name: string; shortDescription: string; description: string };

export type TTestAssessments = Record<TTestAssessment, TTestAssessmentDetail>;

export type TTestAssessmentsGrouped = Record<"for_her" | "for_him", Partial<Record<TTestAssessment, boolean>>>;

export type TTestPreparationsGrouped = Record<
  "for_her" | "for_him",
  Array<{ side: "LEFT" | "RIGHT" | "CENTER"; imagePath: string; question: string; answer: ReactNode }>
>;

export type TTestStory = { name: string; imagePath: string; description: string };

export type TTestFaqs = Array<{ question: string; answer?: ReactNode }>;

type TTestTarget = {
  imagePath: string;
  points: Array<string>;
};

export type TTestFollowUpCta = {
  title: string;
  description: string;
  ctaLabel: string;
  ctaLink: string;
};

export type TTestPrice = TPrice & {
  price_stripe_id: string;
  product_stripe_id: string;
};

export type TTest = {
  id: string;
  name: string;
  caption?: string; // Ideal as ..., only apply for Menopause
  imagePath: string;
  description: string;
  descriptionLong?: string | ReactNode;
  note?: string;
  prices: Array<TTestPrice>;
  target: string;
  assessmentsGrouped?: TTestAssessmentsGrouped;
  assessmentDescription?: string;
  todo?: string;
  preparations: TTestPreparationsGrouped;
  stories?: Array<TTestStory>;
  targets?: TTestTarget;
  followUpCta: TTestFollowUpCta;
};

export type TTestCheckout = {
  name: string;
  email: string;
  countryCode: string;
  phoneNumber: string;
  couponCode?: string;
  discount: number;
  total: number;
};

export type TTestPaymentMethod = {
  id: string;
  // brand: CardBrand;
  last_digits: string;
  // exp_month: number;
  // exp_year: number;
  // country: string; // "US", etc
  // issuer: string;
  // funding: string;
};

export type TTestPaymentDiscount = {
  id: string;
  amount_cents: number;
  name: string;
  code: string;
  kind: string;
};

export type TTestPayment = {
  purchaseId: string;
  purchaseDate: string;
  paymentDate: string;
  paymentMethod: TTestPaymentMethod;
  discounts: TTestPaymentDiscount[];
  originalAmountCents: number;
  totalAmountCents: number;
  currency: string;
  email: string;
};
