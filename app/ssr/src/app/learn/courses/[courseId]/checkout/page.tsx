"use client";

import { QueryClient } from "@tanstack/react-query";
import { useAtom } from "jotai";
import { useSearchParams } from "next/navigation";
import { type FC, useEffect, useState } from "react";
import { toast } from "sonner";

import { useApiMutateSubscriptionPaymentIntent } from "@/api/payment/course-subscription";
import {
  DEFAULT_LEARN_COURSE_SUBSCRIPTION_ATOM,
  DEFAULT_LEARN_COURSE_SUBSCRIPTION_CURRENCY,
  TLearnCourseSubscriptionAtom,
  learnCourseSubscriptionAtom,
} from "@/atoms/learn/learn-course-subscription";
import UserOnly from "@/components/user-only";
import { useCourseDetail } from "@/hooks/use-course-detail";
import { TLearnCourse, TLearnCoursePrice, TLearnCourseSubscriptionPayload } from "@/types/learn";

import BlockFullCourseCompletion from "./components/block-full-course-completion";
import FormCheckout from "./components/form-checkout";
import FormPayment from "./components/form-payment";

type CourseCheckoutProps = {};
export type TContinueButtonProps = TLearnCourseSubscriptionPayload;

const CourseCheckout: FC<CourseCheckoutProps> = () => {
  const searchParams = useSearchParams();
  const initialPage = searchParams.get("page");
  const orderId = searchParams.get("order_id");

  const queryClient = new QueryClient();
  const { course, coursePrice } = useCourseDetail();
  const { mutateAsync: mutatePaymentIntent, isPending: isMutatingPaymentIntent } = useApiMutateSubscriptionPaymentIntent({});
  const [_courseSubscription, setCourseSubscription] = useAtom(learnCourseSubscriptionAtom);
  const [page, setPage] = useState<"checkout" | "payment">("checkout");
  const [hasFinished, setHasFinished] = useState(false);

  const isLoading = isMutatingPaymentIntent;

  useEffect(() => {
    resetCourseSubscription({ course, coursePrice });
  }, [course]);

  // Reset course subscription atom to default values
  // This is to ensure that the atom is reset when the component mounts
  // and to avoid any stale data from previous subscriptions
  const resetCourseSubscription = async ({ course, coursePrice }: { course: TLearnCourse | null; coursePrice: TLearnCoursePrice | null }) => {
    if (!course) {
      await setCourseSubscription(() => {
        return DEFAULT_LEARN_COURSE_SUBSCRIPTION_ATOM;
      });
      return;
    }

    await setCourseSubscription(async (prev): Promise<TLearnCourseSubscriptionAtom> => {
      const resolvedData = await Promise.resolve(prev);
      const basePrice = coursePrice?.price || 0;
      const total = Math.max(0, basePrice - resolvedData.discount);

      return {
        ...resolvedData,
        total,
        price: coursePrice,
        course: { id: course.id },
        stripe: { ...resolvedData.stripe, currency: coursePrice?.currency || DEFAULT_LEARN_COURSE_SUBSCRIPTION_CURRENCY },
      };
    });
  };

  const setClientSecret = async (clientSecret: string | null) => {
    await setCourseSubscription(async (prev): Promise<TLearnCourseSubscriptionAtom> => {
      const resolvedData = await Promise.resolve(prev);
      return { ...resolvedData, stripe: { ...resolvedData.stripe, clientSecret } };
    });
  };

  const onSubmit = async (paymentData: TContinueButtonProps) => {
    if (!coursePrice) {
      toast.error("Unable to process your payment. Please try to reload the page and try again.");
      return;
    }

    await mutatePaymentIntent(paymentData, {
      onSuccess: (data) => {
        if (data.data.client_secret) setClientSecret(data.data.client_secret);
        setPage("payment");
      },
      onError: (_error) => {
        toast.error("Failed to create subscription intent");
      },
    });
  };

  useEffect(() => {
    (async () => {
      if (initialPage === "success" && orderId && course) {
        setHasFinished(true);

        // add delays to wait for the webhook to be processed, and dialog to be available for the user to read
        await new Promise((resolve) => setTimeout(resolve, 5000));

        await queryClient.invalidateQueries({ queryKey: ["courses", "detail", { id: course.id }] });
        resetCourseSubscription({ course: null, coursePrice: null });

        toast.info("Redirecting to course page...");
        await new Promise((resolve) => setTimeout(resolve, 5000));
        window.location.replace(`${process.env.NEXT_PUBLIC_APP_URL}/learn/courses/${course.id}`);
      }
    })();
  }, []);

  if ((!course || ["ACTIVE", "CANCELLED"].includes(course.subscription_status)) && initialPage !== "success") return null;

  return (
    <UserOnly requireToLogin>
      {/* Checkout page */}
      {page === "checkout" && <FormCheckout isParentLoading={isLoading} onSubmit={onSubmit} />}

      {/* Payment Method selection page */}
      {page === "payment" && (
        <FormPayment
          onClickBack={() => {
            setPage("checkout");
            resetCourseSubscription({ course, coursePrice });
          }}
        />
      )}

      {hasFinished && <BlockFullCourseCompletion courseName={course?.name ?? ""} />}
    </UserOnly>
  );
};

export default CourseCheckout;
