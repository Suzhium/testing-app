import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentReactivateCourseSubscriptionResponse } from "@/models";

export const usePaymentReactivateCourseSubscriptionMutation = () => {
  return useMutation({
    mutationFn: async (subscriptionId: string): Promise<IPaymentReactivateCourseSubscriptionResponse> => {
      return await paymentApiFetch<IPaymentReactivateCourseSubscriptionResponse>(`/v1/external/course/${subscriptionId}/resume`, {
        method: "PUT",
      });
    },
    mutationKey: ["payment-reactivate-course-subscription"],
  });
};
