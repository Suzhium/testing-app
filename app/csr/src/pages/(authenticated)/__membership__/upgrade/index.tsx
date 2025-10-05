import { useAtom } from "jotai";
import { Suspense, lazy, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { membershipAtom, membershipPlaceholderAtom, subscriptionAtom } from "@/atoms";
import { Async } from "@/components/async";
import Spin from "@/components/common/spin";
import ShowIf from "@/components/show-if";
import useBreakpoint, { Breakpoints } from "@/hooks/use-breakpoint";
import {
  usePaymentCreatePaymentMethodIntentMutation,
  usePaymentCreateSubscriptionIntentMutation,
  useUserPutResumePausedMembershipQuery,
} from "@/query";
import { MembershipName } from "@/types";

const ContentDesktop = lazy(() => import("./content-desktop"));
const ContentMobile = lazy(() => import("./content-mobile"));

export const Component = () => {
  // Hooks
  const breakpoint = useBreakpoint();
  const navigate = useNavigate();

  // State
  const [isLoading, setIsLoading] = useState(false);

  const [membership] = useAtom(membershipAtom);
  const [membershipPlaceholder, setMembershipPlaceholder] = useAtom(membershipPlaceholderAtom);
  const [subscription] = useAtom(subscriptionAtom);

  // Query
  const userPutResumePausedMembershipQuery = useUserPutResumePausedMembershipQuery();
  const createSubscriptionIntentMutation = usePaymentCreateSubscriptionIntentMutation();
  const createPaymentMethodIntentMutation = usePaymentCreatePaymentMethodIntentMutation();

  // Functions
  const onSelect = (value: MembershipName) => {
    const selectedPrice = subscription.prices.find((price) => price.lookupKey.includes(value as string));

    setMembershipPlaceholder((prev) => ({
      ...prev,
      membershipName: value,
      priceId: selectedPrice?.id ?? "",
      lookupKey: selectedPrice?.lookupKey ?? "",
      subTotalPriceAmount: selectedPrice?.unitAmount ?? null,
      subTotalPriceCurrency: selectedPrice?.currency ?? null,
      discountPriceAmount: 0,
      discountPriceCurrency: selectedPrice?.currency ?? null,
      totalPriceAmount: selectedPrice?.unitAmount ?? null,
      totalPriceCurrency: selectedPrice?.currency ?? null,
    }));
  };

  const onContinue = async (value: MembershipName) => {
    if (membership.pausedMembership) {
      try {
        setIsLoading(true);

        toast.info("Attempting to resume your membership");

        await userPutResumePausedMembershipQuery.mutateAsync();

        toast.success("Your membership has been resumed");

        // reload the page
        return window.location.reload();
      } catch (e) {
        console.error(e);
        toast.error("Failed to resume your membership");
      } finally {
        setIsLoading(false);
      }
    }

    if (value === MembershipName.SINGLE) {
      navigate("/membership/new/pillar");
    } else if (value === MembershipName.FULL) {
      setMembershipPlaceholder((prev) => ({
        ...prev,
        chosenPillars: ["all"],
      }));

      if (membershipPlaceholder.applyFreeTrial) {
        if (
          (membershipPlaceholder.totalPriceAmount === null || membershipPlaceholder.totalPriceAmount > 0) &&
          !membershipPlaceholder.applyFreeTrial
        ) {
          const intent = await createSubscriptionIntentMutation.mutateAsync({
            price_id: membershipPlaceholder.priceId,
            lookup_key: membershipPlaceholder.lookupKey,
            chosen_pillars: membershipPlaceholder.chosenPillars,
            coupon_id: membershipPlaceholder.couponId ?? undefined,
            promotion_id: membershipPlaceholder.promotionId ?? undefined,
            apply_free_trial: false,
          });

          setMembershipPlaceholder((prev) => ({
            ...prev,
            clientSecret: intent.data?.client_secret,
            orderId: intent.data?.order_id,
            subscriptionId: intent.data?.subscription_id,
          }));
        } else {
          const intent = await createPaymentMethodIntentMutation.mutateAsync();

          setMembershipPlaceholder((prev) => ({
            ...prev,
            clientSecret: intent.data?.client_secret,
            orderId: null,
            subscriptionId: null,
          }));
        }

        navigate("/membership/payment-method");
      } else {
        navigate("/membership/overview");
      }
    } else if (value === MembershipName.CORPORATE) {
      navigate("/membership/eligibility");
    }
  };

  const toggleFreeTrial = () => {
    setMembershipPlaceholder({ ...membershipPlaceholder, applyFreeTrial: !membershipPlaceholder.applyFreeTrial });
  };

  const init = () => {};

  return (
    <Async request={init} skeleton={<Spin />}>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <ContentDesktop
            onSelect={onSelect}
            onContinue={onContinue}
            isContinueDisabled={membershipPlaceholder.membershipName === MembershipName.BASIC}
            membershipPlaceholder={membershipPlaceholder}
            subscription={subscription}
            membership={membership}
            isLoading={isLoading}
            toggleFreeTrial={toggleFreeTrial}
          />
        </Suspense>
      </ShowIf>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <ContentMobile
            onSelect={onSelect}
            onContinue={onContinue}
            isContinueDisabled={membershipPlaceholder.membershipName === MembershipName.BASIC}
            membershipPlaceholder={membershipPlaceholder}
            subscription={subscription}
            membership={membership}
            isLoading={isLoading}
            toggleFreeTrial={toggleFreeTrial}
          />
        </Suspense>
      </ShowIf>
    </Async>
  );
};
