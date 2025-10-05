"use client";

import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js";
import { Stripe, loadStripe } from "@stripe/stripe-js";
import { useAtom } from "jotai";
import { type FC, useEffect, useRef, useState } from "react";

import { useApiGetPaymentConfig } from "@/api/payment/payment-method";
import { userAtom } from "@/atoms";
import { learnCourseSubscriptionAtom } from "@/atoms/learn/learn-course-subscription";
import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import { useCourseDetail } from "@/hooks/use-course-detail";

type FormPaymentProps = {
  onClickBack?: () => void;
};

const FormPayment: FC<FormPaymentProps> = ({ onClickBack }) => {
  const isStripeLoaded = useRef(false);
  const [stripePromise, setStripePromise] = useState<Promise<Stripe | null> | null>(null);
  const [user] = useAtom(userAtom);
  const [courseSubscription, setCourseSubscription] = useAtom(learnCourseSubscriptionAtom);

  const { course } = useCourseDetail();

  const { data: dataPaymentConfig, isSuccess: isSuccessfullyLoadPaymentConfig } = useApiGetPaymentConfig({
    country: user.preferences.SELECTED_COUNTRY ?? "SGP",
    opts: { enabled: !!user.preferences.SELECTED_COUNTRY },
  });

  const setPublishableKey = async (publishableKey: string) => {
    return await setCourseSubscription(async (prev) => {
      const resolvedData = await Promise.resolve(prev);
      return { ...resolvedData, stripe: { ...resolvedData.stripe, publishableKey } };
    });
  };

  useEffect(() => {
    if (isSuccessfullyLoadPaymentConfig) {
      if (isStripeLoaded.current) return;

      const pk = dataPaymentConfig?.data.publishable_key || "";
      setStripePromise(loadStripe(pk));
      setPublishableKey(pk);

      isStripeLoaded.current = true;
    }
  }, [isSuccessfullyLoadPaymentConfig]);

  if (!course) return null;

  if (!courseSubscription.stripe.clientSecret) {
    return null;
  }

  return (
    <div className="w-full mx-auto space-y-8 max-w-7xl desktop:px-19 desktop:py-12">
      <Button className="hidden desktop:flex" variant="icon" size="icon_default" onClick={onClickBack}>
        <Icon size="xl">arrow_left_alt</Icon>
      </Button>

      <EmbeddedCheckoutProvider stripe={stripePromise} options={{ clientSecret: courseSubscription.stripe.clientSecret || "" }}>
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  );
};

export default FormPayment;
