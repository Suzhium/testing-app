import { atomWithStorage } from "jotai/utils";

import { atomStorage } from "@/lib/jotai";
import { TLearnPaymentMethod } from "@/types/learn";

// export interface PaymentMethod {
//   id: string;
//   brand: string;
//   lastDigits: string;
//   expMonth: number;
//   expYear: number;
//   country: string;
//   issuer: string;
//   funding: string;
// }

export interface IPaymentMethodAtom {
  paymentMethods: Array<TLearnPaymentMethod>;
  isInitialized: boolean;
}

export const paymentMethodAtom = atomWithStorage<IPaymentMethodAtom>(
  "paymentMethod",
  { paymentMethods: [], isInitialized: false },
  atomStorage<IPaymentMethodAtom>("local_storage"),
);
