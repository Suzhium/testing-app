"use client";

import { useApiMutateValidateCouponCourse } from "@/api/payment/coupon";
import {
  DEFAULT_LEARN_COURSE_SUBSCRIPTION_CURRENCY,
  TLearnCourseSubscriptionAtom,
  learnCourseSubscriptionAtom,
} from "@/atoms/learn/learn-course-subscription";
import { AdaptiveContent } from "@/components/adaptive-content";
import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";
import { useCourseDetail } from "@/hooks/use-course-detail";
import { formatMoneyCurrency } from "@/lib/number";
import { cn } from "@/lib/utils";
import { useAtom } from "jotai";
import { type FC, useState } from "react";
import { TContinueButtonProps } from "../page";

type FormCheckoutProps = {
  isParentLoading: boolean;
  onSubmit?: (data: TContinueButtonProps) => void;
};

const FormCheckout: FC<FormCheckoutProps> = ({ isParentLoading, onSubmit }) => {
  const [code, setCode] = useState<string>("");
  const [codeSubmitted, setCodeSubmitted] = useState<string>("");
  const [courseSubscription, setCourseSubscription] = useAtom(learnCourseSubscriptionAtom);

  const { course, coursePrice, coursePricePolicy } = useCourseDetail();
  const { mutateAsync: mutateCoupon, isPending: isMutatingCoupon } = useApiMutateValidateCouponCourse({});

  if (!course) return null;

  const isLoading = isParentLoading || isMutatingCoupon;
  const currency = coursePrice?.currency || DEFAULT_LEARN_COURSE_SUBSCRIPTION_CURRENCY;
  const basePrice = coursePrice?.price || 0;

  const setDiscount = async (discount: number) => {
    await setCourseSubscription(async (prev): Promise<TLearnCourseSubscriptionAtom> => {
      const resolvedData = await Promise.resolve(prev);
      const total = Math.max(0, basePrice - discount);
      return {
        ...resolvedData,
        discount,
        total,
        stripe: { ...resolvedData.stripe, currency: coursePrice?.currency || DEFAULT_LEARN_COURSE_SUBSCRIPTION_CURRENCY },
      };
    });
  };

  const setCouponCode = async (code?: string) => {
    await setCourseSubscription(async (prev): Promise<TLearnCourseSubscriptionAtom> => {
      const resolvedData = await Promise.resolve(prev);
      return { ...resolvedData, couponCode: code ? code : undefined };
    });
  };

  const onApplyCode = async () => {
    setCodeSubmitted("");
    await setCouponCode(undefined);

    if (code) {
      try {
        const res = await mutateCoupon({ coupon_id: code, currency });
        setCodeSubmitted(code);

        if (res?.data.is_valid) {
          await setCouponCode(code);
          setCode("");
          await setDiscount(res.data.type === "percent_off" ? (basePrice * (res.data.percent_off || 0)) / 100 : res.data.amount_off || 0);
        }
      } catch (_error) {
        setCodeSubmitted(code);
      }
    }
  };

  const ButtonContinue = ({ className }: { className?: string }) => (
    <Button
      variant="default"
      disabled={isLoading || !coursePrice}
      className={cn("w-full font-semibold", className)}
      onClick={() => {
        onSubmit?.({
          coupon_id: courseSubscription.couponCode,
          return_url: `${process.env.NEXT_PUBLIC_APP_URL}/learn/courses/${course.id}/checkout`,
          course_id: course.id,
          price_id: coursePrice?.price_stripe_id || "",
          product_id: coursePrice?.product_stripe_id || "",
        });
      }}
      aria-label="Continue to Payment"
      title="Continue to Payment"
    >
      {isLoading ? <Icon className="animate-spin">progress_activity</Icon> : "Continue to Payment"}
    </Button>
  );

  const ButtonApplyCode = ({ className }: { className?: string }) => (
    <Button
      variant="secondary"
      disabled={isLoading || !coursePrice || !code || (!code && !!codeSubmitted)}
      className={cn("font-semibold bg-neutral-n100", className)}
      onClick={onApplyCode}
      aria-label="Apply promo code"
      title="Apply promo code"
    >
      Apply <span className="hidden desktop:inline-block">Code</span>
    </Button>
  );

  return (
    <div className="w-full mx-auto space-y-8 max-w-7xl desktop:px-19 desktop:py-12">
      <div className="flex flex-col h-[calc(100dvh-64px)] desktop:h-auto">
        <div className="flex flex-col flex-1 gap-0 desktop:grid desktop:grid-cols-2 desktop:gap-20 bg-neutral-n0">
          <section className="px-4 py-8 bg-neutral-n0 desktop:pl-0 desktop:py-0">
            <div className="flex flex-row items-center gap-4">
              <Button
                className="hidden desktop:flex"
                variant="icon"
                size="icon_default"
                onClick={() => {
                  window.location.replace(`${process.env.NEXT_PUBLIC_APP_URL}/learn/courses/${course.id}`);
                }}
              >
                <Icon size="xl">arrow_left_alt</Icon>
              </Button>

              <AdaptiveContent desktop={<Text variant="h6">Learn Subscription</Text>} mobile={<Text variant="subheading">Learn Subscription</Text>} />
            </div>

            <div className="flex items-start justify-between gap-3 p-4 mt-5 rounded-lg bg-neutral-n100">
              <div className="space-y-1">
                <Text variant="body" className="font-semibold line-clamp-2">
                  {course.name}
                </Text>
                <Text variant="body2" className="line-clamp-1">
                  Annual Subscription
                </Text>
              </div>
              <Text variant="body" className="font-semibold">
                {formatMoneyCurrency(basePrice, currency, coursePricePolicy)}
              </Text>
            </div>
          </section>

          <div className="h-3 bg-neutral-n300 desktop:hidden">&nbsp;</div>

          <div className="flex-none space-y-0 desktop:space-y-10">
            <section className="px-4 py-8 bg-neutral-n0 desktop:py-0">
              <AdaptiveContent desktop={<Text variant="h6">Have a promo code?</Text>} mobile={<Text variant="subheading">Have a promo code?</Text>} />

              <div className="flex flex-row items-center gap-3 mt-5">
                <Input
                  className="h-[47px]"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") onApplyCode();
                  }}
                  disabled={isLoading}
                />
                <ButtonApplyCode />
              </div>

              {codeSubmitted && (
                <div className="mt-3">
                  {codeSubmitted !== courseSubscription.couponCode && (
                    <Text variant="body" className="text-red-500">
                      Promo code "{codeSubmitted}" is invalid.
                    </Text>
                  )}
                  {codeSubmitted === courseSubscription.couponCode && (
                    <Text variant="body" className="text-system-success-500">
                      Promo code "{courseSubscription.couponCode}" applied.
                    </Text>
                  )}
                </div>
              )}
            </section>

            <div className="h-3 bg-neutral-n300 desktop:hidden">&nbsp;</div>

            <section className="px-4 py-8 space-y-5 bg-neutral-n0 desktop:py-0">
              <AdaptiveContent desktop={<Text variant="h6">Price Details</Text>} mobile={<Text variant="subheading">Price Details</Text>} />

              <div className="flex items-start justify-between gap-3 mt-5">
                <div className="space-y-1">
                  <Text variant="body" className="font-semibold text-pretty">
                    {course.name} Subscription
                  </Text>
                  <Text variant="body2" className="line-clamp-1">
                    Annual Subscription
                  </Text>
                </div>
                <Text variant="body" className="font-semibold">
                  {formatMoneyCurrency(basePrice, currency, coursePricePolicy)}
                </Text>
              </div>

              {courseSubscription.couponCode && (
                <div className="flex items-start justify-between gap-3 mt-5">
                  <div className="flex flex-row items-center gap-1">
                    <Text variant="body" className="font-semibold text-pretty text-primary-p500">
                      {courseSubscription.couponCode}
                    </Text>

                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-auto p-1"
                      disabled={isLoading}
                      onClick={async () => {
                        setCode("");
                        setCodeSubmitted("");
                        await setCouponCode(undefined);
                        await setDiscount(0);
                      }}
                      aria-label="Remove promo code"
                      title="Remove promo code"
                    >
                      <Icon size="sm">close</Icon>
                    </Button>
                  </div>

                  <Text variant="body" className="font-semibold text-primary-p500">
                    -{formatMoneyCurrency(courseSubscription.discount, currency, coursePricePolicy)}
                  </Text>
                </div>
              )}

              <Separator />

              <div className="flex items-start justify-between gap-3 mt-5">
                <Text variant="subheading">Total</Text>
                <div className="flex flex-col items-end">
                  <Text variant="subheading">{formatMoneyCurrency(courseSubscription.total, currency, coursePricePolicy)}</Text>

                  {courseSubscription.couponCode && (
                    <Text variant="body2" className="text-primary-p500">
                      Saved {formatMoneyCurrency(courseSubscription.discount, currency, coursePricePolicy)}
                    </Text>
                  )}
                </div>
              </div>

              <ButtonContinue className="hidden mt-3 desktop:block" />
            </section>
          </div>
        </div>
        <div className="flex-none p-4">
          <ButtonContinue className="desktop:hidden" />
        </div>
      </div>
    </div>
  );
};

export default FormCheckout;
