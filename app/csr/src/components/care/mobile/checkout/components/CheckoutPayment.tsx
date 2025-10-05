import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js";
import { type Stripe, loadStripe } from "@stripe/stripe-js";
import { useEffect, useRef, useState } from "react";

import type { CheckoutProps } from "@/components/care/interface";
import ShowIf from "@/components/show-if";

export default function CheckoutPayment(props: CheckoutProps) {
  const { appointmentForm, subscription } = props;

  // State
  const isStripeLoaded = useRef(false);
  const [stripePromise, setStripePromise] = useState<Promise<Stripe | null> | null>(null);

  useEffect(() => {
    if (isStripeLoaded.current) return;

    setStripePromise(loadStripe(subscription.stripe.publishableKey));
    isStripeLoaded.current = true;
  }, [appointmentForm?.client_secret]);

  return (
    <div style={{ width: "calc(100% - 32px)", padding: "0 16px" }}>
      <ShowIf condition={!!appointmentForm?.client_secret}>
        <EmbeddedCheckoutProvider stripe={stripePromise} options={{ clientSecret: appointmentForm?.client_secret || undefined }}>
          <EmbeddedCheckout />
        </EmbeddedCheckoutProvider>
      </ShowIf>
    </div>
  );
}
