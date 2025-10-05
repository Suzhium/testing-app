import { env } from "@env";
import { Elements } from "@stripe/react-stripe-js";
import { type Stripe, type StripeElements, loadStripe } from "@stripe/stripe-js";
import { useAtom } from "jotai";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";

import { membershipPlaceholderAtom, shopAtom, subscriptionAtom } from "@/atoms";
import Spin from "@/components/common/spin";
import ShowIf from "@/components/show-if";
import useBreakpoint, { Breakpoints } from "@/hooks/use-breakpoint";
import {
  usePaymentCreatePaymentMethodIntentMutation,
  usePaymentGetPaymentMethodsQuery,
  usePaymentReactivateCourseSubscriptionMutation,
} from "@/query";

import { PATH_HOME } from "@/constants";
import { ContentDesktop } from "./content-desktop";
import { ContentMobile } from "./content-mobile";
import type { AddPaymentMethodIntentType } from "./interface";

export const Component = () => {
  // State
  const [membershipPlaceholder, setMembershipPlaceholder] = useAtom(membershipPlaceholderAtom);
  const [subscription] = useAtom(subscriptionAtom);
  const [isLoading, setIsLoading] = useState(false);
  const [shop] = useAtom(shopAtom);

  // Hooks
  const breakpoint = useBreakpoint();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const intent = (searchParams.get("intent") || "") as unknown as AddPaymentMethodIntentType;
  const subject = searchParams.get("subject") || "";
  const object = searchParams.get("object") || "";

  // Query
  const createPaymentMethodIntentMutation = usePaymentCreatePaymentMethodIntentMutation();
  const stripePromise = loadStripe(subscription.stripe.publishableKey);
  const reactivateCourseSubscription = usePaymentReactivateCourseSubscriptionMutation();
  const getPaymentMethods = usePaymentGetPaymentMethodsQuery();

  // Functions
  const handleSubmit = (stripe: Stripe | null, elements: StripeElements | null) => async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!stripe || !elements) return;

    setIsLoading(true);

    try {
      await stripe.confirmSetup({
        elements,
        confirmParams: {
          return_url: env.VITE_SSR_URL,
        },
        redirect: "if_required",
      });

      if (intent === "course-reactivation" && !!subject && !!object) {
        await reactivateCourseSubscription.mutateAsync(subject);

        // Add some delay to webhook to be processed
        await new Promise((resolve) => setTimeout(resolve, 1500));

        toast.success("Payment method added successfully!");

        window.location.href = `${env.VITE_SSR_URL}/learn/courses/${object}`;

        return;
      }

      toast.success("Payment method added successfully!");
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const goBack = () => {
    navigate(-1);
  };

  const createIntent = async () => {
    const intent = await createPaymentMethodIntentMutation.mutateAsync();

    await setMembershipPlaceholder({
      ...membershipPlaceholder,
      clientSecret: intent.data?.client_secret,
    });
  };

  useEffect(() => {
    (async () => {
      const { data } = await getPaymentMethods.refetch();

      if ((data?.data.payment_methods ?? []).length > 0) {
        toast.error("You already have a payment method. Redirecting you back...");
        setTimeout(() => {
          window.location.href = PATH_HOME;
        }, 1000);
        return;
      }

      await createIntent();
    })();
  }, []);

  if (!membershipPlaceholder.clientSecret) {
    return <Spin />;
  }

  return (
    <Elements stripe={stripePromise} options={{ clientSecret: membershipPlaceholder.clientSecret || "" }}>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <ContentDesktop handleSubmit={handleSubmit} goBack={goBack} isLoading={isLoading} intent={intent} shop={shop} />
      </ShowIf>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <ContentMobile handleSubmit={handleSubmit} goBack={goBack} isLoading={isLoading} intent={intent} shop={shop} />
      </ShowIf>
    </Elements>
  );
};
