import { atomWithStorage } from "jotai/utils";

import { atomStorage } from "@/lib/jotai";
import { TLearnCourse, TLearnPaymentMethod } from "@/types/learn";
import { TCurrency, TPrice } from "@/types/locale";

export type TLearnCourseSubscriptionAtom = {
  total: number;
  discount: number;
  couponCode?: string;
  price: TPrice | null;
  stripe: {
    publishableKey: string;
    clientSecret: string | null;
    paymentMethodId: string | null;
    selectedPaymentMethod: TLearnPaymentMethod | null;
    currency: TCurrency;
  };
  course: Pick<TLearnCourse, "id"> | null;
};

export const DEFAULT_LEARN_COURSE_SUBSCRIPTION_CURRENCY: TCurrency = "sgd";
export const DEFAULT_LEARN_COURSE_SUBSCRIPTION_ATOM: TLearnCourseSubscriptionAtom = {
  total: 0,
  discount: 0,
  price: null,
  stripe: {
    publishableKey: "",
    clientSecret: null,
    paymentMethodId: null,
    currency: DEFAULT_LEARN_COURSE_SUBSCRIPTION_CURRENCY,
    selectedPaymentMethod: null,
  },
  course: null,
};

export const learnCourseSubscriptionAtom = atomWithStorage<TLearnCourseSubscriptionAtom>(
  "course_subscription",
  DEFAULT_LEARN_COURSE_SUBSCRIPTION_ATOM,
  atomStorage<TLearnCourseSubscriptionAtom>("local_storage"),
);
