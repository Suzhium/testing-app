import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IValidateTestCouponRequest, IValidateTestCouponResponse } from "@/models";

export const usePaymentValidateTestCouponMutation = () => {
  return useMutation({
    mutationFn: async (payload: IValidateTestCouponRequest): Promise<IValidateTestCouponResponse> => {
      return await paymentApiFetch<IValidateTestCouponResponse>("/v1/external/coupon/test", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["payment-validate-test-coupon"],
  });
};
