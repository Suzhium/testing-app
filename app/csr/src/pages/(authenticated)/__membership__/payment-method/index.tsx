import { env } from "@env";
import { Elements } from "@stripe/react-stripe-js";
import { type Stripe, type StripeElements, loadStripe } from "@stripe/stripe-js";
import { useAtom } from "jotai";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";

import { type PaymentMethod, membershipPlaceholderAtom, paymentMethodAtom, subscriptionAtom } from "@/atoms";
import ShowIf from "@/components/show-if";
import useBreakpoint, { Breakpoints } from "@/hooks/use-breakpoint";
import { usePaymentCreatePaymentMethodIntentMutation, usePaymentCreateSubscriptionIntentMutation, usePaymentGetPaymentMethodsQuery } from "@/query";
import { MembershipName } from "@/types";

import { PATH_HOME } from "@/constants";
import { ContentDesktop } from "./content-desktop";
import { ContentMobile } from "./content-mobile";

export const Component = () => {
  // State
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod | null>(null);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [membershipPlaceholder, setMembershipPlaceholder] = useAtom(membershipPlaceholderAtom);
  const [subscription] = useAtom(subscriptionAtom);
  const [paymentMethod] = useAtom(paymentMethodAtom);

  // Hooks
  const breakpoint = useBreakpoint();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Query
  const createSubscriptionIntentMutation = usePaymentCreateSubscriptionIntentMutation();
  const getPaymentMethodsQuery = usePaymentGetPaymentMethodsQuery({ enabled: false });
  const createPaymentMethodIntentMutation = usePaymentCreatePaymentMethodIntentMutation();
  const stripePromise = loadStripe(subscription.stripe.publishableKey);

  // Functions
  const handleSubmit = (stripe: Stripe | null, elements: StripeElements | null) => async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const sourceUrl = searchParams.get("source") || "";

    if (!stripe || !elements) return;

    setIsLoading(true);

    try {
      if (selectedPaymentMethod === null) {
        if (membershipPlaceholder.totalPriceAmount === 0 || membershipPlaceholder.applyFreeTrial) {
          const result = await stripe.confirmSetup({
            elements,
            confirmParams: {
              return_url: `${env.VITE_SSR_URL}/membership`,
            },
            redirect: "if_required",
          });

          if (result.error) {
            toast.error(result.error.message);
            return console.error(result.error.message);
          }

          const paymentMethods = await getPaymentMethodsQuery.refetch();

          if (paymentMethods.data?.data.payment_methods.length === 0) {
            return console.error("No payment methods found");
          }

          const payload = {
            price_id: membershipPlaceholder.priceId,
            lookup_key: membershipPlaceholder.lookupKey,
            chosen_pillars: membershipPlaceholder.chosenPillars,
            coupon_id: membershipPlaceholder.couponId ?? undefined,
            promotion_id: membershipPlaceholder.promotionId ?? undefined,
            payment_method_id: paymentMethods.data?.data.payment_methods[0]?.id ?? "",
            apply_free_trial: membershipPlaceholder.applyFreeTrial,
          };

          await createSubscriptionIntentMutation.mutateAsync(payload);

          navigate(`/membership/successful?ft=${membershipPlaceholder.applyFreeTrial ? "true" : "false"}&source=${sourceUrl ?? PATH_HOME}`);
        } else {
          const result = await stripe.confirmPayment({
            elements,
            confirmParams: {
              return_url: `${env.VITE_SSR_URL}/membership/successful?ft=${membershipPlaceholder.applyFreeTrial ? "true" : "false"}&source=${sourceUrl ?? PATH_HOME}`,
            },
          });

          if (result.error) {
            toast.error(result.error.message);
            return console.error(result.error.message);
          }
        }
      } else {
        const payload = {
          price_id: membershipPlaceholder.priceId,
          lookup_key: membershipPlaceholder.lookupKey,
          chosen_pillars: membershipPlaceholder.chosenPillars,
          coupon_id: membershipPlaceholder.couponId ?? undefined,
          promotion_id: membershipPlaceholder.promotionId ?? undefined,
          payment_method_id: selectedPaymentMethod.id,
          apply_free_trial: membershipPlaceholder.applyFreeTrial,
        };

        await createSubscriptionIntentMutation.mutateAsync(payload);

        navigate(`/membership/successful?ft=${membershipPlaceholder.applyFreeTrial ? "true" : "false"}&source=${sourceUrl ?? PATH_HOME}`);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!membershipPlaceholder.clientSecret) {
      if (membershipPlaceholder.applyFreeTrial || searchParams.get("ft") === "true") {
        createIntent();
        return;
      }
      navigate("/membership/upgrade");
    }

    if (paymentMethod.paymentMethods.length > 0) {
      setSelectedPaymentMethod(paymentMethod.paymentMethods[0] as PaymentMethod);
    }
  }, []);

  const createIntent = async () => {
    const intent = await createPaymentMethodIntentMutation.mutateAsync();
    const selectedPrice = subscription.prices.find((price) => price.lookupKey.includes(MembershipName.FULL));
    await setMembershipPlaceholder({
      ...membershipPlaceholder,
      membershipName: MembershipName.FULL,
      priceId: selectedPrice?.id ?? "",
      lookupKey: selectedPrice?.lookupKey ?? "",
      subTotalPriceAmount: selectedPrice?.unitAmount ?? null,
      subTotalPriceCurrency: selectedPrice?.currency ?? null,
      discountPriceAmount: 0,
      discountPriceCurrency: selectedPrice?.currency ?? null,
      totalPriceAmount: selectedPrice?.unitAmount ?? null,
      totalPriceCurrency: selectedPrice?.currency ?? null,
      chosenPillars: ["all"],
      clientSecret: intent.data?.client_secret,
      orderId: null,
      subscriptionId: null,
      // applyFreeTrial: subscription.freeTrialAvailable,
      applyFreeTrial: false,
    });
  };

  if (!membershipPlaceholder.clientSecret) {
    return null;
  }

  return (
    <Elements stripe={stripePromise} options={{ clientSecret: membershipPlaceholder.clientSecret || "" }}>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <ContentDesktop
          handleSubmit={handleSubmit}
          isLoading={isLoading}
          membershipPlaceholder={membershipPlaceholder}
          subscription={subscription}
          paymentMethod={paymentMethod}
          navigate={navigate}
          selectedPaymentMethod={selectedPaymentMethod}
          setSelectedPaymentMethod={setSelectedPaymentMethod}
          isPopoverOpen={isPopoverOpen}
          setIsPopoverOpen={setIsPopoverOpen}
        />
      </ShowIf>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <ContentMobile
          handleSubmit={handleSubmit}
          isLoading={isLoading}
          membershipPlaceholder={membershipPlaceholder}
          subscription={subscription}
          paymentMethod={paymentMethod}
          navigate={navigate}
          selectedPaymentMethod={selectedPaymentMethod}
          setSelectedPaymentMethod={setSelectedPaymentMethod}
          isPopoverOpen={isPopoverOpen}
          setIsPopoverOpen={setIsPopoverOpen}
        />
      </ShowIf>
    </Elements>
  );
};
