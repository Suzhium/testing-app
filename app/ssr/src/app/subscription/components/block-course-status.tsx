import { QueryClient } from "@tanstack/react-query";
import Link from "next/link";
import type { FC } from "react";
import { toast } from "sonner";

import { useApiMutateCancelCourseSubscription, useApiMutateReactivateCourseSubscription } from "@/api/payment/course-subscription";
import ShowIf from "@/components/show-if";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { formatDate } from "@/lib/date";
import { TLearnCourse, TLearnCoursePrice } from "@/types/learn";

import DialogCancel from "./dialog-cancel";
import DialogReactivate from "./dialog-reactivate";

type BlockCourseStatusProps = {
  course: TLearnCourse;
  coursePrice: TLearnCoursePrice | null;
  hasPaymentMethod: boolean;
};

const BlockCourseStatus: FC<BlockCourseStatusProps> = ({ course, coursePrice, hasPaymentMethod }) => {
  const queryClient = new QueryClient();

  const HAS_ACTIVE_SUBSCRIPTION = course.subscription_status === "ACTIVE";
  const HAS_INACTIVE_SUBSCRIPTION = course.subscription_status === "CANCELLED";
  const HAS_SUBSCRIPTION = HAS_ACTIVE_SUBSCRIPTION || HAS_INACTIVE_SUBSCRIPTION; // Has subscription means the user has either an active or inactive subscription
  const HAS_NO_SUBSCRIPTION = ["INACTIVE", "NEVER"].includes(course.subscription_status); // Has no subscription means the user has neither an active nor inactive subscription
  const USER_ALLOWED_TO_CANCEL = HAS_ACTIVE_SUBSCRIPTION && !course.subscription_is_membership; // User is allowed to cancel if they have an active subscription and a subscription end date

  const { mutateAsync: cancelSubscription } = useApiMutateCancelCourseSubscription({ subscriptionId: course.subscription_id || "" });
  const { mutateAsync: reactivateSubscription } = useApiMutateReactivateCourseSubscription({ subscriptionId: course.subscription_id || "" });

  const CourseButton = () => {
    if (HAS_ACTIVE_SUBSCRIPTION) {
      return (
        <DialogCancel
          course={course}
          coursePrice={coursePrice}
          trigger={
            <Button variant="secondary" className="w-full font-semibold" disabled={!USER_ALLOWED_TO_CANCEL}>
              Cancel Subscription
            </Button>
          }
          onConfirm={onCancelConfirmed}
        />
      );
    }

    if (HAS_INACTIVE_SUBSCRIPTION && hasPaymentMethod) {
      return (
        <DialogReactivate
          course={course}
          coursePrice={coursePrice}
          trigger={
            <Button variant="default" className="w-full font-semibold">
              Reactivate Subscription
            </Button>
          }
          onConfirm={onReactivationConfirmed}
        />
      );
    }

    if (HAS_INACTIVE_SUBSCRIPTION && !hasPaymentMethod) {
      return (
        <Button variant="default" className="w-full font-semibold">
          <Link href={`/account/add-payment-method?intent=course-reactivation&subject=${course.subscription_id}&object=${course.id}`}>
            Add Card To Reactivate
          </Link>
        </Button>
      );
    }

    if (HAS_NO_SUBSCRIPTION) {
      return (
        <Button asChild variant="default" className="w-full font-semibold">
          <Link href={`/learn/courses/${course.id}/checkout`}>
            <span className="truncate">Get Access</span>
          </Link>
        </Button>
      );
    }

    return null;
  };

  const onCancelConfirmed = async ({ reason, feedback }: { reason: string; feedback: string }) => {
    // Handle subscription cancellation logic here
    if (USER_ALLOWED_TO_CANCEL) {
      await cancelSubscription(
        { cancellation_reason: reason === "Others" ? feedback : reason },
        {
          onSuccess: async () => {
            toast.success("Subscription cancelled successfully");

            // Add delays to allow webhooks to be processed
            await new Promise((resolve) => setTimeout(resolve, 1500));

            await queryClient.invalidateQueries({ queryKey: ["courses", "list"] });

            window.location.reload();
          },
          onError: () => {
            toast.error("Failed to cancel subscription. Please try again.");
          },
        },
      );
    }
  };

  const onReactivationConfirmed = async () => {
    await reactivateSubscription(
      {},
      {
        onSuccess: async () => {
          toast.success("Subscription re-activated successfully");

          // Add delays to allow webhooks to be processed
          await new Promise((resolve) => setTimeout(resolve, 1500));

          await queryClient.invalidateQueries({ queryKey: ["courses", "list"] });

          window.location.reload();
        },
        onError: () => {
          toast.error("Failed to re-activate subscription. Please try again.");
        },
      },
    );
  };

  return (
    <>
      {HAS_SUBSCRIPTION && course.subscription_end_date && (
        <div>
          <Text variant="body" className="font-medium">
            <ShowIf condition={HAS_ACTIVE_SUBSCRIPTION}>Subscription renews on {formatDate(course.subscription_end_date)}</ShowIf>
            <ShowIf condition={HAS_INACTIVE_SUBSCRIPTION}>Subscription ends on {formatDate(course.subscription_end_date)}</ShowIf>
          </Text>
        </div>
      )}

      <CourseButton />
    </>
  );
};

export default BlockCourseStatus;
