import { useAtom } from "jotai";
import { Suspense, lazy, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { membershipPlaceholderAtom, subscriptionAtom } from "@/atoms";
import { Async } from "@/components/async";
import ShowIf from "@/components/show-if";
import useBreakpoint, { Breakpoints } from "@/hooks/use-breakpoint";
import {
  usePaymentCreatePaymentMethodIntentMutation,
  usePaymentCreateSubscriptionIntentMutation,
  usePaymentValidateSubscriptionCouponMutation,
} from "@/query";
import { MembershipName } from "@/types";

const ContentDesktop = lazy(() => import("./content-desktop"));
const ContentMobile = lazy(() => import("./content-mobile"));

export const Component = () => {
  // State
  const [isLoading, setIsLoading] = useState(false);
  const [subscription] = useAtom(subscriptionAtom);
  const [membershipPlaceholder, setMembershipPlaceholder] = useAtom(membershipPlaceholderAtom);

  // Hooks
  const breakpoint = useBreakpoint();
  const navigate = useNavigate();

  // Query
  const createSubscriptionIntentMutation = usePaymentCreateSubscriptionIntentMutation();
  const createPaymentMethodIntentMutation = usePaymentCreatePaymentMethodIntentMutation();
  const validateCouponMutation = usePaymentValidateSubscriptionCouponMutation();

  // Functions
  const onInputPromoCode = (event: React.ChangeEvent<HTMLInputElement>) => {
    setMembershipPlaceholder((prev) => ({ ...prev, couponCode: event.target.value }));
  };

  const onCheckCoupon = async () => {
    if (!membershipPlaceholder.couponCode) return;
    try {
      setIsLoading(true);
      const coupon = await validateCouponMutation.mutateAsync({
        lookup_key: membershipPlaceholder.lookupKey,
        price_id: membershipPlaceholder.priceId,
        coupon_id: membershipPlaceholder.couponCode.toUpperCase(),
      });

      setMembershipPlaceholder(() => ({
        ...membershipPlaceholder,
        isCouponCodeValid: true,
        couponId: membershipPlaceholder.couponCode?.toUpperCase() ?? null,
        subTotalPriceAmount: coupon.data?.sub_total_price_amount,
        subTotalPriceCurrency: coupon.data?.sub_total_price_currency,
        discountPriceAmount: coupon.data?.discount_price_amount,
        discountPriceCurrency: coupon.data?.discount_price_currency,
        totalPriceAmount: coupon.data?.total_price_amount,
        totalPriceCurrency: coupon.data?.total_price_currency,
      }));
    } catch (_e) {
      setMembershipPlaceholder((prev) => ({ ...prev, isCouponCodeValid: false }));
    } finally {
      setIsLoading(false);
    }
  };

  const onContinue = async () => {
    try {
      setIsLoading(true);

      if ((membershipPlaceholder.totalPriceAmount === null || membershipPlaceholder.totalPriceAmount > 0) && !membershipPlaceholder.applyFreeTrial) {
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
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const init = () => {
    if (!membershipPlaceholder.membershipName) return;

    if (membershipPlaceholder.membershipName === MembershipName.BASIC) {
      const selectedPrice = subscription.prices.find((price) => price.lookupKey.includes("all"));

      setMembershipPlaceholder((prev) => ({
        ...prev,
        membershipName: MembershipName.FULL,
        chosenPillars: ["all"],
        priceId: selectedPrice?.id ?? "",
        lookupKey: selectedPrice?.lookupKey ?? "",
        subTotalPriceAmount: selectedPrice?.unitAmount ?? null,
        subTotalPriceCurrency: selectedPrice?.currency ?? null,
        discountPriceAmount: 0,
        discountPriceCurrency: selectedPrice?.currency ?? null,
        totalPriceAmount: selectedPrice?.unitAmount ?? null,
        totalPriceCurrency: selectedPrice?.currency ?? null,
      }));
    }
  };

  useEffect(() => {
    if (!membershipPlaceholder.membershipName) navigate("/membership/upgrade");
  }, []);

  return (
    <Async request={init}>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <Suspense>
          <ContentDesktop
            onInputPromoCode={onInputPromoCode}
            onContinue={onContinue}
            isLoading={isLoading}
            onCheckCoupon={onCheckCoupon}
            isCheckingCoupon={validateCouponMutation.isPending}
            membershipPlaceholder={membershipPlaceholder}
          />
        </Suspense>
      </ShowIf>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <Suspense>
          <ContentMobile
            onInputPromoCode={onInputPromoCode}
            onContinue={onContinue}
            isLoading={isLoading}
            onCheckCoupon={onCheckCoupon}
            isCheckingCoupon={validateCouponMutation.isPending}
            membershipPlaceholder={membershipPlaceholder}
          />
        </Suspense>
      </ShowIf>
    </Async>
  );
};
