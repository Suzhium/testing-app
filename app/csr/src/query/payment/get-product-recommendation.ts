import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentGetProductRecommendationResponse } from "@/models";

export const usePaymentGetProductRecommendationQuery = () => {
  return useMutation({
    mutationFn: async (config: { productId: string; country: string }) => {
      return await paymentApiFetch<IPaymentGetProductRecommendationResponse>(
        `/v1/external/product/${config.productId}/recommendation?country=${config.country ?? ""}`,
        {
          method: "GET",
        },
      );
    },
    mutationKey: ["payment-get-product-recommendation"],
  });
};
