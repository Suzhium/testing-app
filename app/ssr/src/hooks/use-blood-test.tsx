import { ReactNode, createContext, useContext, useState } from "react";

import { TESTS } from "@/app/diagnostic-tests/[categoryId]/constants";
import { TEST_ASSESSMENTS_FERTILITY } from "@/app/diagnostic-tests/[categoryId]/constants/fertility";
import { TEST_ASSESSMENTS_MENOPAUSE } from "@/app/diagnostic-tests/[categoryId]/constants/menopause";
import { DEFAULT_BLOOD_TEST_CURRENCY, IShopPolicy } from "@/atoms";
import { TTest, TTestAssessmentDetail, TTestCategory, TTestCategoryValues, TTestPrice } from "@/types/diagnostic-tests";

interface BloodTestContextProps {
  categoryId: TTestCategory | null;
  setCategoryById: (categoryId: TTestCategory) => void;

  category: TTestCategoryValues | null;
  availableAssessments: Record<string, TTestAssessmentDetail> | null;

  testId: TTest["id"] | null;
  setTestId: (testId: TTest["id"], categoryId: TTestCategory) => void;
  test: TTest | null;
  otherTests: TTest[] | undefined;

  testPrice: TTestPrice | null;
  testPricePolicy: IShopPolicy | null;
}

const BloodTestContext = createContext<BloodTestContextProps | undefined>(undefined);

export const BloodTestProvider = ({ children }: { children: ReactNode }) => {
  const [categoryId, setCategoryId] = useState<TTestCategory | null>(null);

  const [category, setCategory] = useState<TTestCategoryValues | null>(null);
  const [availableAssessments, setAvailableAssessments] = useState<Record<string, TTestAssessmentDetail> | null>(null);

  const [testId, setTestId] = useState<TTest["id"] | null>(null);
  const [test, setTest] = useState<TTest | null>(null);

  const otherTests = category?.tests.filter((test) => test.id !== testId);

  const testPrice = test?.prices?.find((price) => price.currency.toLowerCase() === DEFAULT_BLOOD_TEST_CURRENCY) ?? null;

  const testPricePolicy = testPrice
    ? {
        country: testPrice.country,
        country_code: testPrice.country_code,
        currency: testPrice.currency,
        shipping_fee_cents: 0,
        free_shipping_threshold_cents: 0,
        show_decimal: testPrice.show_decimal,
        thousand_separator: testPrice.thousand_separator,
        appointment_price_cents: 0,
        non_cents: testPrice.non_cents,
      }
    : null;

  return (
    <BloodTestContext.Provider
      value={{
        categoryId,
        setCategoryById: (categoryId) => {
          setCategoryId(categoryId);
          setCategory(TESTS?.[categoryId]);

          const TEST_ASSESSMENTS = categoryId === "fertility" ? TEST_ASSESSMENTS_FERTILITY : TEST_ASSESSMENTS_MENOPAUSE;
          setAvailableAssessments(TEST_ASSESSMENTS);
        },

        category,
        availableAssessments,

        testId,
        setTestId: (testId, categoryId) => {
          setTestId(testId);
          setTest(TESTS?.[categoryId]?.tests.find((test) => test.id === testId) ?? null);
        },
        test,
        otherTests,

        testPrice,
        testPricePolicy,
      }}
    >
      {children}
    </BloodTestContext.Provider>
  );
};

export const useBloodTest = (): BloodTestContextProps => {
  const context = useContext(BloodTestContext);

  if (!context) throw new Error("useBloodTest must be used within an BloodTestProvider");

  return context;
};
