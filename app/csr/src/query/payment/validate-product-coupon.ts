import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IValidateProductCouponRequest, IValidateProductCouponResponse } from "@/models";

export const usePaymentValidateProductCouponMutation = () => {
  return useMutation({
    mutationFn: async (payload: IValidateProductCouponRequest): Promise<IValidateProductCouponResponse> => {
      return await paymentApiFetch<IValidateProductCouponResponse>("/v1/external/coupon/product", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["payment-validate-product-coupon"],
  });
};
