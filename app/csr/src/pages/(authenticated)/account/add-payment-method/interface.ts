import type { IShopAtom } from "@/atoms";
import type { Stripe, StripeElements } from "@stripe/stripe-js";

export type AddPaymentMethodIntentType = "course-reactivation" | "";

export interface ContentProps {
  handleSubmit: (stripe: Stripe | null, elements: StripeElements | null) => (event: React.FormEvent<HTMLFormElement>) => Promise<void>;
  isLoading: boolean;
  intent: AddPaymentMethodIntentType;
  goBack: () => void;
  shop: IShopAtom;
}
