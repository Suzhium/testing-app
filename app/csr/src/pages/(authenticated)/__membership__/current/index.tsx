import { env } from "@env";
import { type Stripe, type StripeElements, loadStripe } from "@stripe/stripe-js";
import { differenceInDays, parseISO } from "date-fns";
import { useAtom } from "jotai";
import { type ChangeEvent, Suspense, lazy, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { membershipAtom, membershipPlaceholderAtom, paymentMethodAtom, subscriptionAtom } from "@/atoms";
import { Async } from "@/components/async";
import Spin from "@/components/common/spin";
import ShowIf from "@/components/show-if";
import useBreakpoint, { Breakpoints } from "@/hooks/use-breakpoint";
import {
  usePaymentCancelSubscriptionMutation,
  usePaymentCreatePaymentMethodIntentMutation,
  usePaymentGetPaymentMethodsQuery,
  usePaymentUpdatePaymentMethodMutation,
  useUserCreateMembershipCancellationMutation,
  useUserGetMembershipResumptionPreferenceQuery,
  useUserGetPausedMembershipQuery,
  useUserPutMembershipResumptionPreferenceMutation,
  useUserPutResumePausedMembershipQuery,
} from "@/query";
import { usePaymentResumeSubscriptionMutation } from "@/query/payment/resume-subscription";
import { MembershipName } from "@/types";

import type { MembershipCancellationPlaceholder } from "./interface";

const ContentDesktop = lazy(() => import("./content-desktop"));
const ContentMobile = lazy(() => import("./content-mobile"));

export const Component = () => {
  // State
  const [isLoading, setIsLoading] = useState(false);
  const [showCancellationModal, setShowCancellationModal] = useState(false);
  const [showReactivationModal, setShowReactivationModal] = useState(false);
  const [remainingMembershipDays, setRemainingMembershipDays] = useState(0);
  const [showAddPaymentMethodModal, setShowAddPaymentMethodModal] = useState(false);
  const [cancellationModalPage, setCancellationModalPage] = useState(0);
  const [message, setMessage] = useState<string>("");
  const [membershipCancellationPlaceholder, setMembershipCancellationPlaceholder] = useState<MembershipCancellationPlaceholder>({
    feedback: "",
    reasons: [],
  });
  const [stripePromise, setStripePromise] = useState<Promise<Stripe | null> | null>(null);
  const isStripeLoaded = useRef(false);
  const [membership, setMembership] = useAtom(membershipAtom);
  const [paymentMethod, setPaymentMethod] = useAtom(paymentMethodAtom);
  const [membershipPlaceholder, setMembershipPlaceholder] = useAtom(membershipPlaceholderAtom);
  const [subscription] = useAtom(subscriptionAtom);

  // Hooks
  const navigate = useNavigate();
  const breakpoint = useBreakpoint();

  // Query
  const userMembershipCancellationMutation = useUserCreateMembershipCancellationMutation();
  const createPaymentMethodIntentMutation = usePaymentCreatePaymentMethodIntentMutation();
  const paymentCancelSubscriptionMutation = usePaymentCancelSubscriptionMutation();
  const paymentResumeSubscriptionMutation = usePaymentResumeSubscriptionMutation();
  const paymentUpdatePaymentMethodMutation = usePaymentUpdatePaymentMethodMutation();
  const userPutResumePausedMembershipQuery = useUserPutResumePausedMembershipQuery();
  const paymentMethodsQuery = usePaymentGetPaymentMethodsQuery({ enabled: false });
  const userPutMembershipResumptionPreferenceMutation = useUserPutMembershipResumptionPreferenceMutation();
  const userGetMembershipResumptionPreferenceQuery = useUserGetMembershipResumptionPreferenceQuery({ enabled: false });
  const userGetPausedMembershipQuery = useUserGetPausedMembershipQuery({ enabled: false });

  // Functions
  const handleToggleReason = (value: string) => {
    if (membershipCancellationPlaceholder.reasons.includes(value)) {
      setMembershipCancellationPlaceholder((prev: MembershipCancellationPlaceholder) => ({
        ...prev,
        reasons: prev.reasons.filter((r) => r !== value),
      }));
    } else {
      setMembershipCancellationPlaceholder((prev: MembershipCancellationPlaceholder) => ({
        ...prev,
        reasons: [...prev.reasons, value],
      }));
    }
  };

  const handleCloseCancellationModal = () => {
    setShowCancellationModal(false);
    setCancellationModalPage(0);
    setMembershipCancellationPlaceholder({
      feedback: "",
      reasons: [],
    });
  };

  const handleInputFeedback = (event: ChangeEvent<HTMLTextAreaElement>) => {
    if (event.target.value.includes("\n")) {
      event.preventDefault();
      return;
    }

    setMembershipCancellationPlaceholder((prev: MembershipCancellationPlaceholder) => ({
      ...prev,
      feedback: event.target.value,
    }));
  };

  const handleCancelPlan = async () => {
    try {
      setIsLoading(true);

      await Promise.all([
        userMembershipCancellationMutation.mutateAsync({
          feedback: membershipCancellationPlaceholder.feedback,
          reasons: membershipCancellationPlaceholder.reasons.join(","),
          subscription_id: membership.subscriptionId ?? "",
        }),
        paymentCancelSubscriptionMutation.mutateAsync(membership.subscriptionId ?? ""),
      ]);

      setMembership((prev) => ({ ...prev, cancelDate: new Date() }));

      handleCloseCancellationModal();

      setMessage("Membership cancelled");
    } catch {
    } finally {
      setIsLoading(false);
    }
  };

  const handleReactivatePlan = async () => {
    try {
      setIsLoading(true);

      await paymentResumeSubscriptionMutation.mutateAsync(membership.subscriptionId ?? "");

      setMembership((prev) => ({ ...prev, cancelDate: null }));

      setShowReactivationModal(false);

      setMessage("Membership re-activated");
    } catch {
    } finally {
      setIsLoading(false);
    }
  };

  const handleShowAddPaymentMethodModal = async (): Promise<void> => {
    try {
      setIsLoading(true);
      const intent = await createPaymentMethodIntentMutation.mutateAsync();
      setMembershipPlaceholder((prev) => ({
        ...prev,
        clientSecret: intent.data?.client_secret,
        orderId: null,
        subscriptionId: null,
      }));

      setShowAddPaymentMethodModal(true);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddCard =
    (stripe: Stripe | null, elements: StripeElements | null) =>
    async (event: React.FormEvent<HTMLFormElement>): Promise<void> => {
      try {
        event.preventDefault();

        if (!stripe || !elements) return;

        setIsLoading(true);

        const result = await stripe.confirmSetup({
          elements,
          confirmParams: {
            return_url: `${env.VITE_SSR_URL}/membership/current`,
          },
          redirect: "if_required",
        });

        if (result.error) {
          toast.error(result.error.message);
          return console.error(result.error.message);
        }

        const updatedPaymentMethod = await paymentMethodsQuery.refetch();

        if (updatedPaymentMethod.data?.data.payment_methods.length === 0) {
          // Show error to your customer (for example, payment details incomplete)
          return console.error("No payment method found");
        }

        // Hook the payment method to the current subscription
        await paymentUpdatePaymentMethodMutation.mutateAsync({
          payment_method_id: updatedPaymentMethod.data?.data.payment_methods[0]?.id as string,
          subscription_id: membership.subscriptionId as string,
        });

        setPaymentMethod((prev) => ({
          ...prev,
          paymentMethods: [
            {
              id: updatedPaymentMethod.data?.data.payment_methods[0]?.id as string,
              brand: updatedPaymentMethod.data?.data.payment_methods[0]?.brand as string,
              lastDigits: updatedPaymentMethod.data?.data.payment_methods[0]?.last_digits as string,

              expMonth: updatedPaymentMethod.data?.data.payment_methods[0]?.exp_month as number,
              expYear: updatedPaymentMethod.data?.data.payment_methods[0]?.exp_year as number,
              country: updatedPaymentMethod.data?.data.payment_methods[0]?.country as string,
              issuer: updatedPaymentMethod.data?.data.payment_methods[0]?.issuer as string,
              funding: updatedPaymentMethod.data?.data.payment_methods[0]?.funding as string,
            },
          ],
        }));

        // reload the page
        window.location.reload();
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
        setShowAddPaymentMethodModal(false);
      }
    };

  const toggleUserMembershipResumptionPreference = async () => {
    try {
      setIsLoading(true);

      let isAutomatic: boolean;
      if (!userGetMembershipResumptionPreferenceQuery.data?.data?.is_automatic) {
        isAutomatic = true;
      } else {
        isAutomatic = false;
      }

      await userPutMembershipResumptionPreferenceMutation.mutateAsync({
        is_automatic: isAutomatic,
      });
      await userGetMembershipResumptionPreferenceQuery.refetch();
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResumeMembership = async (): Promise<void> => {
    try {
      setIsLoading(true);

      await userPutResumePausedMembershipQuery.mutateAsync();

      // reload the page
      window.location.reload();
    } catch (e) {
      console.error(e);
      toast.error("Failed to resume your membership");
    } finally {
      setIsLoading(false);
    }
  };

  const init = async () => {
    let shouldRedirect = false;

    if (!membership || (membership.membershipName === MembershipName.BASIC && !membership.pausedMembership)) {
      shouldRedirect = true;
    }

    if (shouldRedirect) {
      navigate("/membership/upgrade", {
        replace: true,
      });
      return;
    }

    const [pausedMembership] = await Promise.all([userGetPausedMembershipQuery.refetch(), userGetMembershipResumptionPreferenceQuery.refetch()]);

    const pausedDate = parseISO(pausedMembership?.data?.data.paused_at ?? "");
    const endedDate = parseISO(pausedMembership?.data?.data.ended_at ?? "");

    if (endedDate > pausedDate) setRemainingMembershipDays(differenceInDays(endedDate, pausedDate));
  };

  useEffect(() => {
    if (isStripeLoaded.current) return;

    setStripePromise(loadStripe(subscription.stripe.publishableKey));
    isStripeLoaded.current = true;
  }, []);

  return (
    <Async request={init} skeleton={<Spin />}>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <ContentMobile
            navigate={navigate}
            membership={membership}
            showCancellationModal={showCancellationModal}
            setShowCancellationModal={setShowCancellationModal}
            cancellationModalPage={cancellationModalPage}
            setCancellationModalPage={setCancellationModalPage}
            showReactivationModal={showReactivationModal}
            setShowReactivationModal={setShowReactivationModal}
            isLoading={isLoading}
            handleCancelPlan={handleCancelPlan}
            handleReactivatePlan={handleReactivatePlan}
            membershipCancellationPlaceholder={membershipCancellationPlaceholder}
            setMembershipCancellationPlaceholder={setMembershipCancellationPlaceholder}
            message={message}
            handleToggleReason={handleToggleReason}
            handleCloseCancellationModal={handleCloseCancellationModal}
            handleInputFeedback={handleInputFeedback}
            membershipPlaceholder={membershipPlaceholder}
            paymentMethod={paymentMethod}
            showAddPaymentMethodModal={showAddPaymentMethodModal}
            setShowAddPaymentMethodModal={setShowAddPaymentMethodModal}
            handleShowAddPaymentMethodModal={handleShowAddPaymentMethodModal}
            stripePromise={stripePromise}
            handleAddCard={handleAddCard}
            membershipResumptionPreference={userGetMembershipResumptionPreferenceQuery.data}
            pausedMembership={userGetPausedMembershipQuery.data}
            toggleUserMembershipResumptionPreference={toggleUserMembershipResumptionPreference}
            remainingMembershipDays={remainingMembershipDays}
            handleResumeMembership={handleResumeMembership}
            subscription={subscription}
          />
        </Suspense>
      </ShowIf>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <ContentDesktop
            navigate={navigate}
            membership={membership}
            showCancellationModal={showCancellationModal}
            setShowCancellationModal={setShowCancellationModal}
            cancellationModalPage={cancellationModalPage}
            setCancellationModalPage={setCancellationModalPage}
            showReactivationModal={showReactivationModal}
            setShowReactivationModal={setShowReactivationModal}
            isLoading={isLoading}
            handleCancelPlan={handleCancelPlan}
            handleReactivatePlan={handleReactivatePlan}
            membershipCancellationPlaceholder={membershipCancellationPlaceholder}
            setMembershipCancellationPlaceholder={setMembershipCancellationPlaceholder}
            message={message}
            handleToggleReason={handleToggleReason}
            handleCloseCancellationModal={handleCloseCancellationModal}
            handleInputFeedback={handleInputFeedback}
            membershipPlaceholder={membershipPlaceholder}
            paymentMethod={paymentMethod}
            showAddPaymentMethodModal={showAddPaymentMethodModal}
            setShowAddPaymentMethodModal={setShowAddPaymentMethodModal}
            handleShowAddPaymentMethodModal={handleShowAddPaymentMethodModal}
            stripePromise={stripePromise}
            handleAddCard={handleAddCard}
            membershipResumptionPreference={userGetMembershipResumptionPreferenceQuery.data}
            pausedMembership={userGetPausedMembershipQuery.data}
            toggleUserMembershipResumptionPreference={toggleUserMembershipResumptionPreference}
            remainingMembershipDays={remainingMembershipDays}
            handleResumeMembership={handleResumeMembership}
            subscription={subscription}
          />
        </Suspense>
      </ShowIf>
    </Async>
  );
};
