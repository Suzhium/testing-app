import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js";
import { type Stripe, loadStripe } from "@stripe/stripe-js";
import { ArrowLeft } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import type { CheckoutProps } from "@/components/care/interface";
import ShowIf from "@/components/show-if";

import styles from "./CheckoutPayment.module.scss";

export default function CheckoutPayment(props: CheckoutProps) {
  const { appointmentForm, subscription, handleBack } = props;

  // State
  const isStripeLoaded = useRef(false);
  const [stripePromise, setStripePromise] = useState<Promise<Stripe | null> | null>(null);

  useEffect(() => {
    if (isStripeLoaded.current) return;

    setStripePromise(loadStripe(subscription.stripe.publishableKey));
    isStripeLoaded.current = true;
  }, [appointmentForm?.client_secret]);

  return (
    <div style={{ maxWidth: "50%", marginBottom: "16px" }}>
      <ShowIf condition={!!appointmentForm?.client_secret}>
        <div className={styles.checkoutInformation}>
          <div className={styles.checkoutInformation__header}>
            <ArrowLeft onClick={handleBack} />
          </div>
        </div>

        <EmbeddedCheckoutProvider stripe={stripePromise} options={{ clientSecret: appointmentForm?.client_secret || undefined }}>
          <EmbeddedCheckout />
        </EmbeddedCheckoutProvider>
      </ShowIf>
    </div>
  );
}
