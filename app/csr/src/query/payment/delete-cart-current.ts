import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";

export const usePaymentDeleteCurrentCartQuery = () => {
  return useMutation({
    mutationFn: async (): Promise<void> => {
      return await paymentApiFetch<void>("/v1/external/cart/current", {
        method: "DELETE",
      });
    },
    mutationKey: ["payment-delete-current-cart"],
  });
};
