import { atomStorage } from "@/lib/jotai";
import { TTest, TTestPaymentMethod } from "@/types/diagnostic-tests";
import { TCurrency, TPrice } from "@/types/locale";
import { atomWithStorage } from "jotai/utils";

export type TTestCheckoutAtom = {
  total: number;
  discount: number;
  couponCode?: string;
  price: TPrice | null;
  orderId?: string | null;
  stripe: {
    publishableKey: string;
    clientSecret: string | null;
    paymentMethodId: string | null;
    selectedPaymentMethod: TTestPaymentMethod | null;
    currency: TCurrency;
  };
  test: {
    id: TTest["id"] | null;
  };
};

export const DEFAULT_BLOOD_TEST_CURRENCY: TCurrency = "sgd";
export const DEFAULT_BLOOD_TEST_ATOM: TTestCheckoutAtom = {
  total: 0,
  discount: 0,
  price: null,
  stripe: {
    publishableKey: "",
    clientSecret: null,
    paymentMethodId: null,
    currency: DEFAULT_BLOOD_TEST_CURRENCY,
    selectedPaymentMethod: null,
  },
  test: {
    id: null,
  },
};

export const bloodTestsCheckoutAtom = atomWithStorage<TTestCheckoutAtom>(
  "blood_tests_checkout",
  DEFAULT_BLOOD_TEST_ATOM,
  atomStorage<TTestCheckoutAtom>("local_storage"),
);
