import type { Stripe, StripeElements } from "@stripe/stripe-js";
import type { NavigateFunction } from "react-router-dom";

import type { IMembershipPlaceholderAtom, IPaymentMethodAtom, ISubscriptionAtom, PaymentMethod } from "@/atoms";

export interface ContentProps {
  membershipPlaceholder: IMembershipPlaceholderAtom;
  subscription: ISubscriptionAtom;
  paymentMethod: IPaymentMethodAtom;
  handleSubmit: (stripe: Stripe | null, elements: StripeElements | null) => (event: React.FormEvent<HTMLFormElement>) => Promise<void>;
  isLoading?: boolean;
  navigate: NavigateFunction;
  selectedPaymentMethod: PaymentMethod | null;
  setSelectedPaymentMethod: React.Dispatch<React.SetStateAction<PaymentMethod | null>>;
  isPopoverOpen: boolean;
  setIsPopoverOpen: React.Dispatch<React.SetStateAction<boolean>>;
}
