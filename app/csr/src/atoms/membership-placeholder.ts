import { atomWithStorage } from "jotai/utils";

import { atomStorage } from "@/lib/jotai";
import type { MembershipName } from "@/types";

export interface IMembershipPlaceholderAtom {
  membershipName: MembershipName | null;
  chosenPillars: string[];
  paymentMethodId: string | null;
  couponCode: string | null;
  isCouponCodeValid: boolean | null;
  clientSecret: string | null;
  orderId: string | null;
  subscriptionId: string | null;
  couponId: string | null;
  promotionId: string | null;
  totalPriceAmount: number | null;
  totalPriceCurrency: string | null;
  subTotalPriceAmount: number | null;
  subTotalPriceCurrency: string | null;
  discountPriceAmount: number | null;
  discountPriceCurrency: string | null;
  applyFreeTrial: boolean;
  priceId: string;
  lookupKey: string;
}

export const membershipPlaceholderAtom = atomWithStorage<IMembershipPlaceholderAtom>(
  "membership-placeholder",
  {
    membershipName: null,
    chosenPillars: [],
    paymentMethodId: null,
    couponCode: null,
    isCouponCodeValid: null,
    clientSecret: null,
    orderId: null,
    subscriptionId: null,
    couponId: null,
    promotionId: null,
    totalPriceAmount: null,
    totalPriceCurrency: null,
    subTotalPriceAmount: null,
    subTotalPriceCurrency: null,
    discountPriceAmount: null,
    discountPriceCurrency: null,
    applyFreeTrial: false,
    priceId: "",
    lookupKey: "",
  },
  atomStorage<IMembershipPlaceholderAtom>("local_storage"),
);
