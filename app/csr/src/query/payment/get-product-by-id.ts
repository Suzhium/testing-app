import { useQuery } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentGetProductByIdResponse } from "@/models";

export const usePaymentGetProductByIdQuery = (config?: Partial<{ enabled: boolean; productId: string }>) => {
  return useQuery({
    queryFn: async () => {
      return await paymentApiFetch<IPaymentGetProductByIdResponse>(`/v1/external/product/${config?.productId}`, {
        method: "GET",
      });
    },
    queryKey: ["payment-get-product-by-id"],
    enabled: config?.enabled ?? false,
  });
};
