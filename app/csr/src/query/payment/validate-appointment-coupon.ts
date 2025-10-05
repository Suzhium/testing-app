import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IValidateAppointmentCouponRequest, IValidateAppointmentCouponResponse } from "@/models";

export const usePaymentValidateAppointmentCouponMutation = () => {
  return useMutation({
    mutationFn: async (payload: IValidateAppointmentCouponRequest): Promise<IValidateAppointmentCouponResponse> => {
      return await paymentApiFetch<IValidateAppointmentCouponResponse>("/v1/external/coupon/appointment", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["payment-validate-appointment-coupon"],
  });
};
