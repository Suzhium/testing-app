import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentGetCurrentCartResponse } from "@/models";

export const usePaymentGetCartByIdQuery = () => {
  return useMutation({
    mutationFn: async (cartID: string) => {
      return await paymentApiFetch<IPaymentGetCurrentCartResponse>(`/v1/external/cart/${cartID}`, {
        method: "GET",
      });
    },
    mutationKey: ["payment-get-cart-by-id"],
  });
};
