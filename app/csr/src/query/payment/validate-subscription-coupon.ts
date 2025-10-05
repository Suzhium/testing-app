import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IValidateSubscriptionCouponRequest, IValidateSubscriptionCouponResponse } from "@/models";

export const usePaymentValidateSubscriptionCouponMutation = () => {
  return useMutation({
    mutationFn: async (payload: IValidateSubscriptionCouponRequest): Promise<IValidateSubscriptionCouponResponse> => {
      return await paymentApiFetch<IValidateSubscriptionCouponResponse>("/v1/external/coupon/subscription", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["payment-validate-subscription-coupon"],
  });
};
